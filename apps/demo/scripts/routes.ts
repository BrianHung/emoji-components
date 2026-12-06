// With --e2e or E2E_BUILD=1, also the test pages at /e2e/pages/<name>/, outside the site's chrome
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { writeRoutes } from "@brianhung/docs-ui/routes";

const root = new URL("..", import.meta.url);
writeRoutes(root, { app: "src/app/(site)", sections: { examples: "exampleRoute" }, wrappers: { "custom-emoji": "Packs" } });

const dir = fileURLToPath(new URL("src/app/(e2e)", root));
rmSync(dir, { recursive: true, force: true });
if (process.argv.includes("--e2e") || process.env.E2E_BUILD === "1") {
  const e2e = fileURLToPath(new URL("e2e/pages", root));
  const pages: Record<string, string> = Object.fromEntries(
    readdirSync(e2e, { withFileTypes: true })
      .filter((e) => e.isDirectory() && existsSync(join(e2e, e.name, "main.tsx")))
      .map((e) => [e.name, `e2e/pages/${e.name}/main`]),
  );
  pages.og = "scripts/og/main";
  const TITLES: Record<string, string> = { contracts: "Docs contracts", fonts: "Twemoji first paint", hero: "README hero", rendering: "Rendering", seams: "Swapped parts", og: "Open Graph" };
  const HEAD: Record<string, string> = { og: `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" precedence="default" />` };
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, "layout.tsx"),
    `import "@/globals.css";

export const metadata = { robots: { index: false } };

export default function TestLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
`,
  );
  for (const [name, module] of Object.entries(pages)) {
    const page = join(dir, "e2e/pages", name);
    mkdirSync(page, { recursive: true });
    writeFileSync(
      join(page, "layout.tsx"),
      `export const metadata = { title: ${JSON.stringify(TITLES[name] ?? name)} };

export default function Layout({ children }: { children: React.ReactNode }) {
  return ${HEAD[name] ? `(\n    <>\n      ${HEAD[name]}\n      {children}\n    </>\n  )` : "children"};
}
`,
    );
    // Client-only: the test pages touch the DOM as they load
    writeFileSync(join(page, "page.tsx"), `"use client";\nimport dynamic from "next/dynamic";\n\nexport default dynamic(() => import("../../../../../../${module}"), { ssr: false });\n`);
  }
}
