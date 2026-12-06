// `@emoji-components/twemoji-font/twemoji.css` without a local build (the font needs Python): the
// published stylesheet, linked from the CDN (next.config.ts swaps this module in).
const link = Object.assign(document.createElement("link"), { rel: "stylesheet", crossOrigin: "anonymous", href: process.env.TWEMOJI_CSS! });
link.onerror = () => link.remove();
document.head.append(link);
