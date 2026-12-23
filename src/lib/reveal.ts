"use client";

import { gsap, MQ, SplitText } from "@/lib/gsap";

/**
 * Kích hoạt các hiệu ứng khai báo qua data-attribute trong một scope:
 *  - data-reveal="up"     : trượt lên + fade
 *  - data-reveal="lines"  : tách dòng, mỗi dòng trượt lên từ mặt nạ
 *  - data-reveal="chars"  : tách ký tự, xoay nhẹ lên
 *  - data-reveal="img"    : ảnh mở từ dưới lên (clip-path) + thu nhỏ scale
 *  - data-reveal="fade"   : chỉ fade
 *  - data-reveal="stagger": các con trực tiếp lần lượt hiện
 *  - data-parallax="0.15" : zoom nhẹ theo cuộn, neo cạnh trên (không bao giờ cắt đầu người)
 *  - data-delay="0.2"     : trễ thêm
 * Gọi bên trong useGSAP(() => setupReveals(ref.current), { scope: ref }).
 */
export function setupReveals(scope: HTMLElement | null) {
  if (!scope) return;
  const mm = gsap.matchMedia();

  mm.add(MQ.reduce, () => {
    gsap.set(scope.querySelectorAll("[data-reveal]"), { autoAlpha: 1 });
  });

  mm.add(MQ.motion, () => {
    const els = scope.querySelectorAll<HTMLElement>("[data-reveal]");
    els.forEach((el) => {
      const type = el.dataset.reveal;
      const delay = Number(el.dataset.delay ?? 0);
      const trigger = { trigger: el, start: "top 88%", once: true };

      switch (type) {
        case "lines":
        case "chars": {
          gsap.set(el, { autoAlpha: 1 });
          SplitText.create(el, {
            type: type === "chars" ? "words,chars" : "lines",
            mask: type === "chars" ? undefined : "lines",
            autoSplit: true,
            // Không gắn aria-label lên thẻ chung (vi phạm ARIA); tách theo dòng nên chữ vẫn đọc tự nhiên
            aria: type === "chars" ? "auto" : "none",
            onSplit(self) {
              const targets = type === "chars" ? self.chars : self.lines;
              return gsap.from(targets, {
                yPercent: type === "chars" ? 60 : 110,
                rotate: type === "chars" ? 8 : 0,
                autoAlpha: type === "chars" ? 0 : 1,
                duration: type === "chars" ? 0.9 : 1.1,
                stagger: type === "chars" ? 0.025 : 0.1,
                ease: "expo.out",
                delay,
                scrollTrigger: trigger,
              });
            },
          });
          break;
        }
        case "img":
          gsap.fromTo(
            el,
            { autoAlpha: 1, clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", delay, scrollTrigger: trigger },
          );
          {
            const inner = el.querySelector("img");
            if (inner) gsap.from(inner, { scale: 1.3, transformOrigin: "50% 0%", duration: 1.8, ease: "expo.out", delay, scrollTrigger: trigger });
          }
          break;
        case "stagger":
          gsap.set(el, { autoAlpha: 1 });
          gsap.from(el.children, { y: 40, autoAlpha: 0, duration: 1, stagger: 0.08, delay, scrollTrigger: trigger });
          break;
        case "fade":
          gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, delay, scrollTrigger: trigger });
          break;
        default:
          gsap.fromTo(el, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 1.2, delay, scrollTrigger: trigger });
      }
    });

    scope.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
      const amount = Number(el.dataset.parallax ?? 0.15);
      gsap.fromTo(
        el,
        { scale: 1 + amount, transformOrigin: "50% 0%" },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
  });

  return () => mm.revert();
}
