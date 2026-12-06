"use client";

import { RenderingPicker } from "./picker";

export default function Page() {
  return (
    <main className="flex flex-col gap-4 p-6">
      <RenderingPicker onSelect={() => {}} />
    </main>
  );
}
