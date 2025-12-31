"use client";

import { ReactLenis } from "lenis/react";

function SmoothScrolling({ children }: { children: React.ReactNode }) {
  // options: lerp defines the "heaviness" of the scroll. 
  // 0.1 is standard, 0.05 is very heavy/luxurious.
  return (
    <ReactLenis root options = {{ lerp: 0.1, duration: 1.5, smoothWheel: true }
}>
  { children }
  </ReactLenis>
  );
}

export default SmoothScrolling;