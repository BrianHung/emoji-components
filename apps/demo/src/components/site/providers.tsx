"use client";

import { SiteProvider, type SiteIcons } from "@brianhung/docs-ui";
import { CheckIcon, ChevronDownIcon, ChevronRightIcon, CopyIcon, MenuIcon, XIcon } from "lucide-react";
import { Toaster } from "@/components/ui/toast";
import { site } from "@/lib/site";
import { SiteEmoji } from "./renderer";

// The site's glyphs are Lucide's, drawn at the size their buttons give them
const icons: Partial<SiteIcons> = {
  copy: () => <CopyIcon />,
  copied: () => <CheckIcon />,
  chevronDown: () => <ChevronDownIcon />,
  check: () => <CheckIcon />,
  chevronRight: ({ className }) => <ChevronRightIcon className={className} />,
  close: () => <XIcon />,
  menu: () => <MenuIcon />,
};

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SiteProvider site={site} icons={icons}>
      <SiteEmoji>
        {children}
        <Toaster />
      </SiteEmoji>
    </SiteProvider>
  );
}
