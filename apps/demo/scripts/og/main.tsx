"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { OgVideo } from "./og-video";

function Frame() {
  const [t, setT] = useState(0);
  useEffect(() => {
    Object.assign(window, { setOgTime: (s: number) => flushSync(() => setT(s)) });
  }, []);
  return <OgVideo t={t} />;
}

// A page of its own, without the site's chrome (scripts/routes.ts routes it at /e2e/pages/og/)
export default function Page() {
  return <Frame />;
}
