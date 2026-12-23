"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 1 });
}

export { gsap, ScrollTrigger, SplitText, Flip, useGSAP };

/**
 * Khoá media query dùng chung cho gsap.matchMedia.
 * Theo yêu cầu: hiệu ứng LUÔN chạy, kể cả khi hệ điều hành/trình duyệt bật "giảm chuyển động".
 */
export const MQ = {
  desktop: "(min-width: 1024px)",
  mobile: "(max-width: 1023px)",
  motion: "all",
  reduce: "not all",
} as const;
