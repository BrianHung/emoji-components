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

export default function Page() {
  return <Frame />;
}
