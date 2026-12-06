"use client";

import { RenderingPicker } from "./picker";

// A page of its own, without the site's chrome (scripts/routes.ts routes it at /e2e/pages/<name>/)
export default function Page() {
  return (
    <main className="flex flex-col gap-4 p-6">
      <RenderingPicker onSelect={() => {}} />
    </main>
  );
}
