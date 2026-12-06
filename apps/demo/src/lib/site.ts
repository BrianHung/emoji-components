import type { SiteConfig } from "@brianhung/docs-ui";
import { EXAMPLES } from "./examples";

export const SITE = "https://emoji.brianhung.me";
export const NAME = "Emoji Components";
export const TAGLINE = "Unstyled, composable emoji picker for React.";
export const PACKAGE = "emoji-components";
export const REPO = "https://github.com/BrianHung/emoji-components";

export const site: SiteConfig = {
  name: NAME,
  url: SITE,
  nav: [
    { id: "docs", label: "Docs", href: "/" },
    { id: "gallery", label: "Gallery", href: "/gallery/" },
    { id: "examples", label: "Examples", href: "/examples/" },
  ],
  github: REPO,
  npm: PACKAGE,
  // No sidebar: one page of docs, and the examples in the header's menu on phones
  sidebar: [],
  menu: [{ label: "Examples", links: EXAMPLES.map((e) => ({ id: e.id, title: e.title, href: e.href })) }],
  readingOrder: [],
  prompt: "Read {url} and help me integrate emoji-components into my app.",
  wide: ["/gallery/"],
  themeKey: "demo:theme",
};
