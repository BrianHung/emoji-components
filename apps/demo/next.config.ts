import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { createMDX } from "fumadocs-mdx/next";
import type { NextConfig } from "next";

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url));
const require = createRequire(import.meta.url);

const registry = path("./registry/");
const src = path("./src/");
const twemojiFont = path("../../packages/twemoji-font/");

/**
 * `@/…` as the registry writes it once installed: the registry's own items are its files here
 * (`@/components/ui/emoji-picker`, `@/hooks/use-emoji-tiptap`…), and the rest is this site's `src/`.
 * `registry/aria` imports shadcn/ui's React Aria base, which the site doesn't use: the contracts
 * page tests it with stand-ins.
 */
function alias(request: string, context: string): string | undefined {
  if (!request.startsWith("@/")) return;
  const rest = request.slice(2);
  if (/[/\\]registry[/\\]aria$/.test(context) && /^components\/ui\/(popover|button)$/.test(rest)) return path("./e2e/pages/contracts/aria-ui.tsx");
  if (rest.startsWith("registry/")) return registry + rest.slice("registry/".length);
  const item = /^components\/ui\/(emoji-picker|emoji-picker-popover|emoji-reaction-bar|emoji-suggestions)$/.exec(rest)?.[1];
  if (item) return `${registry}${item}.tsx`;
  const hook = /^(?:hooks|lib)\/((?:use-)?emoji-(?:tiptap|lexical|prosemirror))$/.exec(rest)?.[1];
  if (hook) return `${registry}${hook}.ts`;
  return src + rest;
}

const font = JSON.parse(readFileSync(`${twemojiFont}package.json`, "utf8"));

const config: NextConfig = {
  output: "export",
  env: { TWEMOJI_CSS: `https://cdn.jsdelivr.net/npm/${font.name}@${font.version}/dist/twemoji.css` },
  trailingSlash: true,
  // As the Vite site rendered: the editors' views mount once
  reactStrictMode: false,
  images: { unoptimized: true },
  transpilePackages: ["@brianhung/docs-ui", "emoji-components", "@emoji-components/core", "@emoji-components/data"],
  experimental: { externalDir: true },
  webpack(config, { webpack }) {
    // The packages from source, as the Vite site read them
    config.resolve.conditionNames = ["@emoji-components/source", ...(config.resolve.conditionNames ?? ["..."])];
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(/^@\//, (resource: { request: string; context: string }) => {
        const [request, query = ""] = resource.request.split("?");
        const to = alias(request!, resource.context);
        if (to) resource.request = query ? `${to}?${query}` : to;
      }),
    );
    // `@emoji-components/data/en/iamcal.json?url`: the data's file, resolved here, as webpack reads a
    // query on a package's path as part of the path its exports must list
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(/^@emoji-components\/data\/.+\?url$/, (resource: { request: string }) => {
        const [request, query] = resource.request.split("?");
        resource.request = `${require.resolve(request!)}?${query}`;
      }),
    );
    // The font needs Python to build, so without a local dist the site loads the published one
    if (!existsSync(`${twemojiFont}dist/twemoji.css`)) config.plugins.push(new webpack.NormalModuleReplacementPlugin(/^@emoji-components\/twemoji-font\/twemoji\.css$/, path("./src/lib/twemoji-cdn.ts")));
    // `?raw` and `?url` imports are a file's text and its URL, never a module: first, so nothing else
    // (CSS, JSON) takes them.
    const oneOf = config.module.rules.find((rule: { oneOf?: unknown[] }) => rule?.oneOf)?.oneOf;
    oneOf.unshift(
      { resourceQuery: /raw/, type: "javascript/auto" },
      { resourceQuery: /^\?url$/, type: "asset/resource" },
      // Transformers.js loads ONNX Runtime's WebAssembly from its CDN, so the site doesn't ship the
      // 27 MB file (over Cloudflare's 25 MiB limit for an asset)
      { test: /ort-wasm.*\.wasm$/, type: "asset/resource", generator: { emit: false } },
    );
    config.module.rules.push(
      // `import source from "./demo.tsx?raw"`: a file's text, for View Code; first, so nothing compiles it.
      { resourceQuery: /raw/, enforce: "pre", use: [path("./loaders/raw.cjs")] },
      // The examples' demos are React components with state, so they run in the browser
      {
        test: /\.tsx$/,
        include: [path("./content/")],
        resourceQuery: { not: [/raw/] },
        enforce: "pre",
        use: [path("./loaders/use-client.cjs")],
      },
      { test: /\.mdx$/, include: [path("./content/")], enforce: "pre", use: [path("./loaders/heading-id.cjs")] },
      { test: /server\.ts$/, include: [path("./.source/")], enforce: "pre", use: [path("./loaders/frontmatter-only.cjs")] },
      // Vite's `import.meta.glob`, where the gallery's looks, the demos and the contracts page read their files
      {
        test: /\.tsx?$/,
        include: [path("./src/styles/index.ts"), path("./src/components/site/demo.tsx"), path("./e2e/pages/")],
        resourceQuery: { not: [/raw/] },
        enforce: "pre",
        use: [path("./loaders/glob.cjs")],
      },
    );
    return config;
  },
};

export default createMDX()(config);
