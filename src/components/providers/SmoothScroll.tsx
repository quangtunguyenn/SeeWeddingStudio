"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { autoScrollTo, renderAllSections, setLenis as storeLenis } from "@/lib/scroll-control";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/** Cuộn tới một anchor (#id) — dùng Lenis nếu có, fallback native. */
export function scrollToHash(lenis: Lenis | null, hash: string) {
  const el = document.querySelector<HTMLElement>(hash);
  if (!el) return;
  if (lenis) autoScrollTo(el, 1.4);
  else {
    renderAllSections();
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const instance = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: true });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- cần instance trong context sau khi mount
    setLenis(instance);
    storeLenis(instance);
    // ScrollTrigger tự refresh khi window "load"; chỉ cần thêm một lần khi font web sẵn sàng
    let alive = true;
    // Link "#..." do Lenis tự xử lý: render đủ các section trước khi Lenis tính vị trí đích
    const onAnchor = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('a[href^="#"]')) renderAllSections();
    };
    window.addEventListener("click", onAnchor, true);
    document.fonts?.ready.then(() => alive && ScrollTrigger.refresh());

    return () => {
      alive = false;
      window.removeEventListener("click", onAnchor, true);
      gsap.ticker.remove(tick);
      storeLenis(null);
      instance.destroy();
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
