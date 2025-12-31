import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// The safe check prevents re-registering on hot reloads
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);

  gsap.defaults({
    duration: 1,
    ease: "power3.out",
  });
}

export { gsap, ScrollTrigger, useGSAP };