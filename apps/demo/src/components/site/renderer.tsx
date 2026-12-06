"use client";

import { IconsProvider, type SiteIcons } from "@brianhung/docs-ui";
import enUrl from "@emoji-components/data/en/iamcal.json?url";
import { EmojiProvider } from "emoji-components";
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, ChevronDownIcon, ChevronRightIcon, CopyIcon, MenuIcon, XIcon } from "lucide-react";
import * as React from "react";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Toaster } from "@/components/ui/toast";
import { type EmojiFont, loadEmojiFont } from "@/lib/emoji-fonts";
import { siteFrequents } from "@/lib/frequents";
import { cn } from "@/lib/utils";

export type SiteRenderer = "auto" | "native" | EmojiFont;
const RENDERERS: { value: SiteRenderer; label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: "native", label: "Native" },
  { value: "twemoji", label: "Twemoji" },
  { value: "noto", label: "Noto" },
];
const KEY = "demo:renderer";

const listeners = new Set<() => void>();
const subscribe = (change: () => void) => (listeners.add(change), () => void listeners.delete(change));
function saved(): SiteRenderer {
  try {
    const value = localStorage.getItem(KEY) as SiteRenderer;
    return RENDERERS.some((r) => r.value === value) ? value : "auto";
  } catch {
    return "auto";
  }
}
function save(value: SiteRenderer) {
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  for (const change of listeners) change();
}

const useSiteRenderer = () => React.useSyncExternalStore(subscribe, saved, () => "auto" as const);

const RendererContext = React.createContext<"native" | "image" | "auto">("auto");
export const useRenderer = () => React.useContext(RendererContext);

const icons: Partial<SiteIcons> = {
  copy: () => <CopyIcon />,
  copied: () => <CheckIcon />,
  chevronDown: () => <ChevronDownIcon />,
  check: () => <CheckIcon />,
  chevronRight: ({ className }) => <ChevronRightIcon className={className} />,
  close: () => <XIcon />,
  menu: () => <MenuIcon />,
  arrowRight: ({ className }) => <ArrowRightIcon className={cn(className, "size-4")} />,
  arrowUpRight: ({ className }) => <ArrowUpRightIcon className={cn(className, "size-4")} />,
};

export function Providers({ children }: { children: React.ReactNode }) {
  const renderer = useSiteRenderer();
  React.useLayoutEffect(() => {
    const font = renderer === "twemoji" || renderer === "noto" ? renderer : undefined;
    if (!font) return void delete document.documentElement.dataset.emojiFont;
    loadEmojiFont(font);
    document.documentElement.dataset.emojiFont = font;
  }, [renderer]);
  const providerRenderer = renderer === "auto" ? "auto" : "native";
  return (
    <IconsProvider icons={icons}>
      <RendererContext.Provider value={providerRenderer}>
        <EmojiProvider data={enUrl} renderer={providerRenderer} defaultFrequents={siteFrequents}>
          {children}
          <Toaster />
        </EmojiProvider>
      </RendererContext.Provider>
    </IconsProvider>
  );
}

function RendererSelect({ className }: { className?: string }) {
  const renderer = useSiteRenderer();
  return (
    <Select items={RENDERERS} value={renderer} onValueChange={(v) => v && save(v as SiteRenderer)}>
      <SelectTrigger aria-label="Renderer" className={cn("min-w-[104px] max-sm:h-10", className)}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {RENDERERS.map((r) => (
            <SelectItem key={r.value} value={r.value}>
              {r.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export function RendererAction() {
  return (
    <>
      <RendererSelect className="max-sm:hidden" />
      <Separator orientation="vertical" className="mx-1 h-4 self-center max-sm:hidden" />
    </>
  );
}

export function RendererSettings({ npm }: { npm: string }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-muted-foreground">Settings</p>
      <div className="flex items-center justify-between gap-3 text-base">
        Renderer
        <RendererSelect />
      </div>
      <a href={`https://www.npmjs.com/package/${npm}`} target="_blank" rel="noreferrer" className="text-base text-foreground/80 hover:text-foreground">
        npm
      </a>
    </div>
  );
}
