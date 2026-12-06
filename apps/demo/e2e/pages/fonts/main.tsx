"use client";

import en from "@emoji-components/data/en/iamcal.json?url";
import { EmojiProvider } from "emoji-components";
import "@emoji-components/twemoji-font/twemoji.css";
import { EmojiPicker, EmojiPickerContent, EmojiPickerFooter, EmojiPickerSearch } from "@/components/ui/emoji-picker";

document.documentElement.dataset.emojiFont = "twemoji";

// A page of its own, without the site's chrome (scripts/routes.ts routes it at /e2e/pages/<name>/)
export default function Page() {
  return (
    <main className="p-6">
      <EmojiProvider data={en} renderer="native">
        <EmojiPicker>
          <EmojiPickerSearch />
          <EmojiPickerContent />
          <EmojiPickerFooter />
        </EmojiPicker>
      </EmojiProvider>
    </main>
  );
}
