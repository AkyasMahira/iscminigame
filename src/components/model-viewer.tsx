"use client";

import { createElement, useEffect } from "react";

export function ModelViewer({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  useEffect(() => {
    import("@google/model-viewer");
  }, []);

  return createElement("model-viewer", {
    src,
    alt,
    class: className,
    "camera-controls": true,
    "disable-zoom": true,
    "disable-pan": true,
    "interaction-prompt": "auto",
    "auto-rotate": true,
    "auto-rotate-delay": 3000,
    "touch-action": "pan-y",
    "shadow-intensity": 0.8,
    style: { background: "transparent", cursor: "grab", outline: "none" },
  });
}
