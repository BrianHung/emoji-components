import type { SiteConfig } from "@brianhung/docs-ui";
import { EXAMPLES } from "./examples";

export const PACKAGE = "emoji-components";
export const REPO = "https://github.com/BrianHung/emoji-components";

export const site: SiteConfig = {
  name: "Emoji Components",
  url: "https://emoji.brianhung.me",
  nav: [
    { id: "docs", label: "Docs", href: "/" },
    { id: "gallery", label: "Gallery", href: "/gallery/" },
    { id: "examples", label: "Examples", href: "/examples/" },
  ],
  github: REPO,
  npm: PACKAGE,
  sidebar: [],
  menu: [{ label: "Examples", links: EXAMPLES.map((e) => ({ id: e.id, title: e.title, href: e.href })) }],
  readingOrder: [],
  prompt: "Read {url} and help me integrate emoji-components into my app.",
  wide: ["/gallery/"],
  themeKey: "demo:theme",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
  card: { image: "/og.png", video: "/og.mp4" },
};
