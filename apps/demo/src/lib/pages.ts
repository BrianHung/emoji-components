import type { PageMeta } from "@brianhung/docs-ui/server";
import { pageMetadata } from "@brianhung/docs-ui/server";
import type { Metadata } from "next";
import { NAME, site, SITE, TAGLINE } from "./site";

/** The pages that aren't MDX: their heading, and the description search engines and link previews show. */
export const HOME: PageMeta = { path: "/", heading: NAME, title: `${NAME} · Unstyled, composable emoji picker for React`, description: TAGLINE };
export const GALLERY: PageMeta = {
  path: "/gallery/",
  heading: "Gallery",
  description: "React emoji pickers, reaction rows, and shortcode typeahead styled like Apple, Slack, Discord, Notion, Linear, and Instagram.",
};
export const EXAMPLES_INDEX: PageMeta = {
  path: "/examples/",
  heading: "Examples",
  description: "React emoji picker recipes and integrations to copy into your app: popovers, search, rendering, custom emoji, custom virtualizers, Tiptap, and Lexical.",
};

const media = { width: 1200, height: 630 };

/** A page's head as the site has always written it: the icons, and a large card with the Open Graph image and video. */
export function metadata(page: PageMeta): Metadata {
  const base = pageMetadata(site, page);
  const title = page.title ?? `${page.heading} · ${NAME}`;
  return {
    ...base,
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      ],
      apple: "/apple-touch-icon.png",
    },
    openGraph: {
      ...base.openGraph,
      images: [{ url: `${SITE}/og.png`, ...media }],
      videos: [{ url: `${SITE}/og.mp4`, type: "video/mp4", ...media }],
    },
    twitter: { card: "summary_large_image", title, description: page.description, images: [`${SITE}/og.png`] },
  };
}
