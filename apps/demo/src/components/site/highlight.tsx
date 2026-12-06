"use client";

import { CodeHighlighter } from "@brianhung/docs-ui";
import { codeToHtml } from "@pierre/highlights";
import { pierreDark, pierreLight } from "@pierre/highlights/themes";

// Pierre's regex engine is large, so only the pages that show code load it
const decoder = new TextDecoder();
const highlight = (code: string, lang: string) => decoder.decode(codeToHtml(code, { lang: lang as Parameters<typeof codeToHtml>[1]["lang"], themes: { light: pierreLight, dark: pierreDark }, defaultColor: "light-dark()" }));

export function Highlighted({ children }: { children: React.ReactNode }) {
  return <CodeHighlighter value={highlight}>{children}</CodeHighlighter>;
}
