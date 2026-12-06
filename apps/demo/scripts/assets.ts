import { readFileSync, writeFileSync } from "node:fs";
import { join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import type { PropRow } from "@brianhung/docs-ui";
import { type MarkdownRules, markdownTable, mdxPage, pageMarkdown, robotsTxt, sitemapXml, writeFiles } from "@brianhung/docs-ui/markdown";
import * as api from "../src/docs/api";
import { EXAMPLES } from "../src/lib/examples";
import { site } from "../src/lib/site";
import { apiReference } from "./api-reference";

const SITE = site.url;
const root = fileURLToPath(new URL("..", import.meta.url));
const tables = api as unknown as MarkdownRules["tables"];
const parts = apiReference();
const used = new Set<string>();
const code = (text: string) => `\`${text}\``;
const read = (path: string) => readFileSync(join(root, path), "utf8");

const rules: MarkdownRules = {
  site: SITE,
  tables,
  resolve: (dir, path) => (path.startsWith("@/registry/") ? join(root, path.slice(2)) : path.startsWith("@/") ? join(root, "src", path.slice(2)) : posix.join(dir, path)),
  blocks: {
    Demo: ({ name }) => name && ['```tsx title="index.tsx"', read(`src/components/demos/${name}/tailwind.tsx`).trim(), "```"].join("\n"),
    AttrTable: ({ head, rows }) =>
      markdownTable(
        JSON.parse(head!),
        (tables[rows!.slice(4)] as string[][]).map(([first, ...rest]) => [code(first!), ...rest]),
      ),
    PartApi: ({ part, props }) => {
      const reference = parts[part!];
      const rows = props ? (tables[props.slice(4)] as PropRow[]) : undefined;
      if (!rows && !reference) throw new Error(`assets: no API reference for ${part}`);
      used.add(part!);
      return [
        ...(rows?.length
          ? [
              markdownTable(
                ["Prop", "Type", "Default", "Description"],
                rows.map((r) => [code(r.name), code(r.type), r.default ?? "", r.description ?? ""]),
              ),
            ]
          : []),
        ...(reference?.attributes.length
          ? [
              markdownTable(
                ["Data attribute", "Type", "Description"],
                reference.attributes.map(([name, type, description]) => [code(name!), type === "—" ? type : code(type!), description!]),
              ),
            ]
          : []),
        ...(reference?.variables.length
          ? [
              markdownTable(
                ["CSS variable", "Default", "Description"],
                reference.variables.map(([name, value, description]) => [code(name!), value!, description!]),
              ),
            ]
          : []),
      ]
        .flatMap((table) => [table, ""])
        .join("\n");
    },
  },
};

const home = mdxPage(join(root, "content"), rules);
const missing = Object.keys(parts).filter((part) => !used.has(part));
if (missing.length) throw new Error(`assets: no API reference block for ${missing.join(", ")}`);

const examples = EXAMPLES.map((e) => ({ ...e, page: mdxPage(join(root, "content/examples", e.id), rules) }));
const index = examples.map((e) => `- [${e.page.title}](${SITE}/examples/${e.id}.md): ${e.page.description}`).join("\n");

writeFiles(join(root, "public"), {
  "docs.md": pageMarkdown(home, `Live docs: ${SITE}/`),
  "examples.md": `# Examples\n\nRecipes and integrations to copy into your app.\n\n${index}\n`,
  ...Object.fromEntries(examples.map((e) => [`examples/${e.id}.md`, pageMarkdown(e.page, `Live example: ${SITE}/examples/${e.id}/`)])),
  "llms.txt": `# Emoji Components

> ${home.description.replace(/\.$/, "")} (emoji-components).

## Quick start

\`npm i emoji-components\`

\`\`\`tsx
"use client";

import { EmojiPicker } from "emoji-components";

export default function Page() {
  return (
    <EmojiPicker.Root onSelect={(selection) => console.log(selection.emoji)}>
      <EmojiPicker.Search />
      <EmojiPicker.Viewport style={{ height: 320 }} />
    </EmojiPicker.Root>
  );
}
\`\`\`

## Docs

- [Emoji Components](${SITE}/docs.md): installation, usage, anatomy, examples, and the API reference of every part.
- [Registry](${SITE}/r/registry.json): shadcn/ui items for the picker, a popover on shadcn/ui, React Aria, or Floating UI, the suggestions menu on Floating UI, and the reaction bar.

## Examples

- [Examples](${SITE}/examples.md): index of the recipes and integrations.
${index}
- [Source examples](https://github.com/BrianHung/emoji-components/tree/main/examples): a popover that stays open, a provider, search, a command palette, rendering, and cells, as files to copy.
`,
  "robots.txt": robotsTxt(SITE, ["/api/"]),
  "sitemap.xml": sitemapXml(SITE, ["/", "/gallery/", "/examples/", ...EXAMPLES.map((e) => e.href)]),
});
writeFileSync(join(root, "src/docs/api-reference.json"), `${JSON.stringify(parts)}\n`);
