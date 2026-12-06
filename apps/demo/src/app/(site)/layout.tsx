import { SiteShell, themeScript } from "@brianhung/docs-ui";
import type { Viewport } from "next";
import { Providers } from "@/components/site/providers";
import { RendererAction, RendererSettings } from "@/components/site/renderer";
import { PACKAGE, site } from "@/lib/site";
import "@/globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

const link = "underline decoration-current/30 underline-offset-4 transition-colors hover:text-foreground hover:decoration-current";

// The emoji font the header's Renderer picked, before the first paint
const emojiFontScript = `try{var f=localStorage.getItem("demo:renderer");if(f==="twemoji"||f==="noto")document.documentElement.dataset.emojiFont=f}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The head script sets `.dark` and `.apple` before the first paint
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `${themeScript(site.themeKey)};${emojiFontScript}` }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* The gallery's scenes: Lato for Slack, Noto Sans for Discord */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Lato:wght@400;700;900&family=Noto+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Providers>
          <SiteShell
            actions={<RendererAction />}
            menu={<RendererSettings npm={PACKAGE} />}
            footer={
              <>
                <a href="https://github.com/jdecked/twemoji" className={link}>
                  Twemoji
                </a>{" "}
                graphics by Twitter and jdecked,{" "}
                <a href="https://creativecommons.org/licenses/by/4.0/" className={link}>
                  CC-BY 4.0
                </a>
                .
              </>
            }
          >
            {children}
          </SiteShell>
        </Providers>
      </body>
    </html>
  );
}
