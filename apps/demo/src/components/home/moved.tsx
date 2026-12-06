"use client";

import * as React from "react";

// Sections that moved: an old link's hash goes where its content is now
const MOVED: Record<string, string> = { parts: "#usage", "custom-virtualizer": "/examples/virtualizer/" };

export function MovedHash() {
  React.useLayoutEffect(() => {
    const moved = MOVED[location.hash.slice(1)];
    if (moved?.startsWith("#")) {
      history.replaceState(history.state, "", moved);
      document.getElementById(moved.slice(1))?.scrollIntoView();
    } else if (moved) location.replace(moved);
  }, []);
  return null;
}
