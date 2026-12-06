import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { docsConfig } from "@brianhung/docs-ui/next";
import { createMDX } from "fumadocs-mdx/next";

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url));
const require = createRequire(import.meta.url);
const registry = path("./registry/");
const twemojiFont = path("../../packages/twemoji-font/");
const font = JSON.parse(readFileSync(`${twemojiFont}package.json`, "utf8"));

// `@/…` as the registry's files write it once installed
function alias(request: string, context: string) {
  const rest = request.slice(2);
  // registry/aria's shadcn React Aria base, which the contracts page stubs
  if (/[/\\]registry[/\\]aria$/.test(context) && /^components\/ui\/(popover|button)$/.test(rest)) return path("./e2e/pages/contracts/aria-ui.tsx");
  if (rest.startsWith("registry/")) return registry + rest.slice("registry/".length);
  const item = /^components\/ui\/(emoji-picker|emoji-picker-popover|emoji-reaction-bar|emoji-suggestions)$/.exec(rest)?.[1];
  if (item) return `${registry}${item}.tsx`;
  const hook = /^(?:hooks|lib)\/((?:use-)?emoji-(?:tiptap|lexical|prosemirror))$/.exec(rest)?.[1];
  if (hook) return `${registry}${hook}.ts`;
  return path("./src/") + rest;
}

export default createMDX()(
  docsConfig(import.meta.url, {
    alias,
    condition: "@emoji-components/source",
    transpile: ["emoji-components", "@emoji-components/core", "@emoji-components/data"],
    glob: [path("./src/styles/index.ts"), path("./src/components/site/demo.tsx"), path("./e2e/pages/")],
    env: { TWEMOJI_CSS: `https://cdn.jsdelivr.net/npm/${font.name}@${font.version}/dist/twemoji.css` },
    webpack(config, { webpack }) {
      // webpack takes a query on a package path as part of the path its exports must list
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(/^@emoji-components\/data\/.+\?url$/, (resource: { request: string }) => {
          const [request, query] = resource.request.split("?");
          resource.request = `${require.resolve(request!)}?${query}`;
        }),
      );
      // The font needs Python to build, so without a local build the site links the published one
      if (!existsSync(`${twemojiFont}dist/twemoji.css`)) config.plugins.push(new webpack.NormalModuleReplacementPlugin(/^@emoji-components\/twemoji-font\/twemoji\.css$/, path("./src/lib/twemoji-cdn.ts")));
      // ONNX Runtime's 27 MB WebAssembly loads from its CDN: Cloudflare caps an asset at 25 MiB
      config.module.rules.find((rule: { oneOf?: unknown[] }) => rule?.oneOf).oneOf.unshift({ test: /ort-wasm.*\.wasm$/, type: "asset/resource", generator: { emit: false } });
      return config;
    },
  }),
);
