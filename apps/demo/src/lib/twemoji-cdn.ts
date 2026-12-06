const link = Object.assign(document.createElement("link"), { rel: "stylesheet", crossOrigin: "anonymous", href: process.env.TWEMOJI_CSS! });
link.onerror = () => link.remove();
document.head.append(link);
