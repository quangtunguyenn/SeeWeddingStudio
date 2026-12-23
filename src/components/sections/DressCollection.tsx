"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Dress, DressCategory } from "@/types";
import { ScrollTrigger, gsap } from "@/lib/gsap";
import { useReveal } from "@/hooks/useReveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { Sparkle } from "@/components/ui/Ornaments";
import { scrollToHash, useLenis } from "@/components/providers/SmoothScroll";
import { selectDress } from "@/lib/booking-bus";

type Filter = "all" | DressCategory;
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "ao-dai", label: "Áo dài cưới" },
  { id: "vay-cuoi", label: "Váy cưới" },
];

export function DressCollection({ dresses }: { dresses: Dress[] }) {
  const lenis = useLenis();
  const grid = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const intro = useRef<ScrollTrigger | null>(null);
  const [filter, setFilter] = useState<Filter>("all"); // danh sách đang hiển thị trong lưới
  const [active, setActive] = useState<Filter>("all"); // tab đang chọn (đổi ngay khi bấm)
  const [viewer, setViewer] = useState<{ dress: Dress; index: number } | null>(null);

  const cards = () => gsap.utils.toArray<HTMLElement>(grid.current?.querySelectorAll("[data-dress]:not(.hidden)") ?? []);

  // Hiệu ứng xuất hiện lần đầu của lưới (tự quản lý, để bộ lọc không xung đột với reveal chung)
  const ref = useReveal<HTMLElement>(() => {
    const g = grid.current;
    if (!g) return;
    gsap.set(g.children, { autoAlpha: 0, y: 40 });
    intro.current = ScrollTrigger.create({
      trigger: g,
      start: "top 85%",
      once: true,
      onEnter: () => gsap.to(cards(), { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08, ease: "expo.out", overwrite: true }),
    });
  });

  useEffect(() => () => void tl.current?.kill(), []);

  /**
   * Chuyển bộ lọc ổn định, không bao giờ làm lộ section bên dưới:
   * - Lưới LUÔN có chiều cao cố định (khoá → tween) từ lúc bấm tới khi mọi hiệu ứng xong; chỉ thả
   *   chiều cao ở cuối cùng. Các thẻ luôn nằm trong luồng (không absolute).
   * - Đổi danh sách bằng flushSync ngay trong timeline → DOM cập nhật đồng bộ, đo & chạy hiệu ứng
   *   liền mạch, không phụ thuộc lịch render của React (kể cả khi bấm A → B → A thật nhanh).
   * - Bấm liên tục: huỷ timeline đang chạy, đi thẳng tới lựa chọn cuối cùng.
   */
  const changeFilter = (next: Filter) => {
    const g = grid.current;
    if (!g || next === active) return;
    setActive(next);
    intro.current?.kill();
    intro.current = null;
    tl.current?.kill();

    const from = g.offsetHeight;
    gsap.set(g, { height: from, overflow: "hidden" });

    const swap = () => {
      flushSync(() => setFilter(next));
      const items = cards();
      gsap.set(items, { autoAlpha: 0, y: 30 });
      gsap.set(g, { height: "auto" });
      const to = g.offsetHeight;
      gsap.set(g, { height: from });
      tl.current = gsap
        .timeline({
          onComplete: () => {
            gsap.set(g, { clearProps: "height,overflow" });
            if (to !== from) ScrollTrigger.refresh(); // vị trí các section phía dưới đã đổi
          },
        })
        .to(g, { height: to, duration: to === from ? 0 : 0.6, ease: "expo.inOut" }, 0)
        .to(items, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06, ease: "expo.out", overwrite: true }, 0.12);
    };

    tl.current = gsap
      .timeline()
      .to(cards(), { autoAlpha: 0, y: 24, duration: 0.3, stagger: 0.02, ease: "power2.in", overwrite: true })
      .add(swap);
  };

  return (
    <section ref={ref} id="kho-vay" className="relative bg-ivory pb-24 pt-16 md:pb-36 md:pt-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal="up" className="eyebrow text-taupe">Kho váy cưới</p>
            <h2 className="mt-5">
              <span data-reveal="lines" className="font-display block text-5xl uppercase md:text-7xl">Váy cưới</span>
              <span data-reveal="lines" data-delay="0.1" className="heading-bold block text-4xl md:text-6xl">& áo dài</span>
            </h2>
            <p data-reveal="up" className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-mute">
              Thuê lẻ cho ngày cưới hoặc đi kèm gói chụp. Hẹn lịch thử trực tiếp tại studio, chỉnh sửa vừa vặn theo số đo.
            </p>
          </div>

          <div data-reveal="up" role="tablist" aria-label="Lọc kho váy" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={active === f.id}
                type="button"
                onClick={() => changeFilter(f.id)}
                className={`relative rounded-full border px-5 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] transition-all duration-500 ${
                  active === f.id ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div ref={grid} className="mt-14 grid grid-cols-2 gap-x-3 gap-y-10 md:mt-20 md:gap-x-6 md:gap-y-14 lg:grid-cols-3">
          {dresses.map((d) => {
            const visible = filter === "all" || d.category === filter;
            return (
              <article key={d.id} data-dress className={`group ${visible ? "" : "hidden"}`}>
                <button
                  type="button"
                  onClick={() => setViewer({ dress: d, index: 0 })}
                  className="relative block aspect-[3/4.3] w-full overflow-hidden rounded-t-[999px] bg-paper"
                  aria-label={`Xem ảnh ${d.name}`}
                >
                  <Image quality={85} src={d.images[0].src} alt={d.images[0].alt} fill sizes="(min-width:1024px) 30vw, 48vw" className="object-cover transition-all duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-105" />
                  {d.images[1] && (
                    <Image quality={85} src={d.images[1].src} alt="" fill sizes="(min-width:1024px) 30vw, 48vw" className="object-cover opacity-0 transition-all duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-105 group-hover:opacity-100" />
                  )}
                  <span className="absolute left-3 top-[18%] bg-paper/90 px-2 py-1 text-[0.55rem] font-semibold tracking-[0.18em] md:left-4">
                    {d.code}
                  </span>
                  <span className="absolute bottom-3 right-3 rounded-full bg-ink/70 px-2.5 py-1 text-[0.58rem] font-medium text-paper backdrop-blur md:bottom-4 md:right-4">
                    {d.images.length} ảnh
                  </span>
                </button>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="eyebrow text-[0.55rem] text-taupe">{d.style}</p>
                    <h3 className="font-display mt-1.5 text-2xl md:text-3xl">{d.name}</h3>
                    <p className="mt-2 hidden max-w-xs text-sm leading-relaxed text-mute md:block">{d.description}</p>
                  </div>
                  <Sparkle className="mt-1 h-4 w-4 shrink-0 text-taupe opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    selectDress(`${d.code} — ${d.name}`);
                    scrollToHash(lenis, "#dat-lich");
                  }}
                  className="mt-3 inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] transition-colors hover:border-ink"
                >
                  Tư vấn mẫu này
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <Lightbox
        images={viewer?.dress.images ?? []}
        index={viewer?.index ?? null}
        title={viewer ? `${viewer.dress.code} · ${viewer.dress.name}` : undefined}
        onIndex={(i) => setViewer((v) => (v && i !== null ? { ...v, index: i } : null))}
      />
    </section>
  );
}
