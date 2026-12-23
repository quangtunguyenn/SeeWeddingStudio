"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { setupReveals } from "@/lib/reveal";
import { INIT_ALL_EVENT } from "@/lib/scroll-control";

/**
 * Trả về ref cho section; mọi [data-reveal] / [data-parallax] bên trong tự động có hiệu ứng.
 *
 * Hiệu năng: phần reveal (SplitText + nhiều ScrollTrigger) chỉ được dựng khi section tiến gần
 * màn hình (trước ~0,4 màn hình), thay vì dựng toàn trang lúc hydrate — giảm mạnh thời gian chặn
 * luồng chính trên mobile. `extra` cũng được dựng trễ như vậy, trừ khi `eager` = true — dùng cho
 * section có pin cần đúng vị trí ngay từ đầu. Khi nhảy tới anchor (menu), INIT_ALL_EVENT buộc mọi
 * section dựng ngay để vị trí đích chính xác.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(extra?: (el: T) => void | (() => void), { eager = false } = {}) {
  const ref = useRef<T>(null);
  useGSAP(
    (_ctx, contextSafe) => {
      const el = ref.current;
      if (!el) return;
      let cleanExtra: void | (() => void) = eager ? extra?.(el) : undefined;
      let cleanReveal: (() => void) | undefined;
      const init = contextSafe!(() => {
        if (!eager) cleanExtra = extra?.(el);
        cleanReveal = setupReveals(el);
      });
      let done = false;
      const start = () => {
        if (done) return;
        done = true;
        io.disconnect();
        window.removeEventListener(INIT_ALL_EVENT, start);
        init();
      };
      const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && start(), {
        rootMargin: "40% 0px 40% 0px",
      });
      io.observe(el);
      window.addEventListener(INIT_ALL_EVENT, start);

      return () => {
        io.disconnect();
        window.removeEventListener(INIT_ALL_EVENT, start);
        cleanReveal?.();
        if (typeof cleanExtra === "function") cleanExtra();
      };
    },
    { scope: ref },
  );
  return ref;
}
