// A page's MDX, compiled by fumadocs-mdx: its body, frontmatter and "On this page" list.
declare module "*.mdx?collection=docs" {
  import type { TOCItemType } from "fumadocs-core/toc";
  import type { MDXContent } from "mdx/types";
  const Content: MDXContent;
  export default Content;
  export const toc: TOCItemType[] | ((props: object) => TOCItemType[]);
  export const frontmatter: Record<string, unknown>;
}

// A file's text (`?raw`) and its URL (`?url`), as Vite gave them
declare module "*?raw" {
  const text: string;
  export default text;
}
declare module "*?url" {
  const url: string;
  export default url;
}

// Vite's eager glob, which loaders/glob.cjs compiles for webpack
interface ImportMeta {
  glob<T = Record<string, unknown>>(pattern: string, options: { eager: true; query?: string; import?: string }): Record<string, T>;
}
