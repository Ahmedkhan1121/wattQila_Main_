"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register once on the client. These plugins touch `window` at import time in
// some environments, so the registration is deliberately guarded.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/** One timing system for every animation in the app. */
export const MOTION = {
  duration: 0.7,
  ease: "power3.out",
  stagger: 0.08,
} as const;

export { gsap, ScrollTrigger, useGSAP };
