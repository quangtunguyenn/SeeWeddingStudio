"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Audience, Service } from "@/types";
import { gsap, MQ } from "@/lib/gsap";
import { useReveal } from "@/hooks/useReveal";
import { ArrowIcon } from "@/components/icons";
import { CurlyArrow, Sparkle, WaveDivider } from "@/components/ui/Ornaments";
import { scrollToHash, useLenis } from "@/components/providers/SmoothScroll";

/** Bố cục collage khi hover: vuông lớn + polaroid đứng + ảnh tròn nhỏ, mỗi lớp trễ khác nhau tạo chiều sâu. */
const layers = [
  { id: "main", box: "left-[56px] top-[78px] h-[250px] w-[250px] -rotate-3", frame: "bg-white p-1.5", img: "", pick: (s: Service) => s.image, lag: 0.45, sizes: "260px" },
  { id: "tall", box: "left-[236px] top-0 w-[150px] rotate-6", frame: "bg-white p-1.5 pb-7", img: "aspect-[4/5]", pick: (s: Service) => s.gallery[0], lag: 0.8, sizes: "160px" },
  { id: "dot", box: "left-0 top-[262px] h-[124px] w-[124px] -rotate-6", frame: "rounded-full bg-white p-1.5", img: "rounded-full", pick: (s: Service) => s.gallery[1], lag: 1.1, sizes: "130px" },
] as const;

export function Services({ services, audiences }: { services: Service[]; audiences: Audience[] }) {
  const lenis = useLenis();
  const [active, setActive] = useState(0);
  const floater = useRef<HTMLDivElement>(null);
  type Mover = { x: (v: number, start?: number) => void; y: (v: number, start?: number) => void };
  const movers = useRef<Mover[] | null>(null);
  const visible = useRef(false);

  const ref = useReveal<HTMLElement>((el) => {
    const mm = gsap.matchMedia();
    mm.add(`${MQ.desktop} and (pointer: fine)`, () => {
      const els = el.querySelectorAll<HTMLElement>("[data-layer]");
      if (!els.length) return;
      gsap.set(els, { autoAlpha: 0, scale: 0.5 });
      movers.current = Array.from(els).map((l, i) => ({
        x: gsap.quickTo(l, "x", { duration: layers[i]?.lag ?? 1.3, ease: "power3" }),
        y: gsap.quickTo(l, "y", { duration: layers[i]?.lag ?? 1.3, ease: "power3" }),
      }));
      return () => {
        movers.current = null;
      };
    });
    return () => mm.revert();
  });

  /** Đưa collage tới vị trí con trỏ; `snap` = nhảy ngay (lúc mới hiện) thay vì trôi từ chỗ cũ. */
  const follow = (e: React.MouseEvent, snap = false) => {
    if (!movers.current) return;
    const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - box.left - 190;
    const y = e.clientY - box.top - 200;
    movers.current.forEach((m) => {
      if (snap) {
        m.x(x, x);
        m.y(y, y);
      } else {
        m.x(x);
        m.y(y);
      }
    });
  };
  const onMove = (e: React.MouseEvent) => {
    if (!visible.current) {
      follow(e, true);
      show(true);
    } else follow(e);
  };
  const show = (on: boolean) => {
    if (!floater.current || !movers.current) return;
    visible.current = on;
    const els = floater.current.querySelectorAll("[data-layer]");
    gsap.to(els, {
      autoAlpha: on ? 1 : 0,
      scale: on ? 1 : 0.5,
      rotate: on ? 0 : (i: number) => (i % 2 ? 14 : -14),
      duration: on ? 0.7 : 0.4,
      stagger: on ? 0.07 : 0.03,
      ease: on ? "back.out(1.6)" : "power3.in",
      overwrite: "auto",
    });
  };

  return (
    <section ref={ref} id="dich-vu" className="relative bg-paper">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Tiêu đề */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p data-reveal="up" className="eyebrow text-taupe">
              Dịch vụ
            </p>
            <h2 className="mt-5">
              <span data-reveal="lines" className="font-display block text-5xl uppercase md:text-7xl">
                Chọn trải nghiệm
              </span>
              <span data-reveal="lines" data-delay="0.1" className="heading-bold mt-1 block text-4xl md:text-6xl">
                của riêng bạn
              </span>
            </h2>
            <CurlyArrow className="mt-6 hidden h-16 w-24 text-ink/60 lg:block" />
            <p data-reveal="up" className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-mute">
              Đặt trọn gói hay chọn lẻ từng dịch vụ — See linh hoạt theo nhu cầu và ngân sách của hai bạn.
            </p>
            <button
              type="button"
              onClick={() => scrollToHash(lenis, "#dat-lich")}
              data-reveal="up"
              className="group mt-8 inline-flex items-center gap-3 bg-ink px-6 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-paper transition-colors hover:bg-smoke"
            >
              Nhận báo giá
              <ArrowIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Danh sách dịch vụ — desktop: hover hiện ảnh theo con trỏ */}
          <div className="relative hidden lg:block" onMouseMove={onMove} onMouseEnter={(e) => { follow(e, true); show(true); }} onMouseLeave={() => show(false)}>
            <ul data-reveal="stagger" className="border-t border-line">
              {services.map((s, i) => (
                <li
                  key={s.id}
                  onMouseEnter={() => setActive(i)}
                  className="group relative grid cursor-default grid-cols-[3rem_1fr_auto] items-baseline gap-6 border-b border-line py-8"
                >
                  <span className="font-display text-xl text-taupe">{s.index}.</span>
                  <div>
                    <h3 className="font-display text-4xl transition-all duration-500 group-hover:translate-x-3 xl:text-5xl">{s.name}</h3>
                    <p className="eyebrow mt-3 text-[0.6rem] text-mute">{s.tagline}</p>
                    <p className="grid grid-rows-[0fr] text-[0.92rem] leading-relaxed text-mute transition-all duration-700 ease-[var(--ease-luxe)] group-hover:grid-rows-[1fr]">
                      <span className="overflow-hidden">
                        <span className="block max-w-md pt-4">{s.description}</span>
                      </span>
                    </p>
                  </div>
                  <ArrowIcon className="h-6 w-6 -rotate-45 text-ink/40 transition-all duration-500 group-hover:rotate-0 group-hover:text-ink" />
                </li>
              ))}
            </ul>
            <div ref={floater} data-floater aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 h-[390px] w-[390px]">
              {layers.map((l, li) => (
                <div key={l.id} data-layer className={`absolute ${l.box}`}>
                  <div className={`relative h-full w-full shadow-[0_30px_60px_-15px_rgb(18_17_16/0.45)] ${l.frame}`}>
                    <div className={`relative h-full w-full overflow-hidden bg-ivory ${l.img}`}>
                      {services.map((s, i) => (
                        <Image
                          key={s.id}
                          quality={85}
                          src={l.pick(s).src}
                          alt=""
                          fill
                          sizes={l.sizes}
                          style={{ transitionDelay: `${li * 90}ms` }}
                          className={`object-cover transition-all duration-700 ease-[var(--ease-luxe)] ${active === i ? "scale-100 opacity-100" : "scale-125 opacity-0"}`}
                        />
                      ))}
                    </div>
                    {l.id === "tall" && (
                      <span className="font-display absolute inset-x-0 bottom-1.5 text-center text-sm text-ink">{services[active]?.index} — See</span>
                    )}
                  </div>
                </div>
              ))}
              <Sparkle data-layer className="absolute left-[330px] top-[300px] h-7 w-7 text-taupe" />
            </div>
          </div>

          {/* Mobile / tablet: thẻ cuộn ngang */}
          <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 lg:hidden">
            {services.map((s) => (
              <article key={s.id} className="w-[76%] shrink-0 snap-center sm:w-[45%]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full">
                  <Image quality={85} src={s.image.src} alt={s.image.alt} fill sizes="(min-width:640px) 45vw, 76vw" className="object-cover" />
                </div>
                <p className="font-display mt-4 text-lg text-mute">{s.index}.</p>
                <h3 className="font-display text-3xl">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{s.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Dành cho ai ---------- */}
      <div className="relative">
        {/* z-10: sóng nằm trên cả ảnh bên phải → mép trên của khối tối + ảnh cùng một đường cong */}
        <WaveDivider className="pointer-events-none absolute inset-x-0 -top-px z-10 h-12 w-full rotate-180 text-paper md:h-20" />
        <div className="speckle grid bg-ink text-paper lg:grid-cols-2">
          <div className="px-6 pb-20 pt-24 md:px-16 md:pb-28 md:pt-36">
            <p data-reveal="up" className="eyebrow text-taupe">
              Dành cho ai?
            </p>
            <h2 className="mt-5">
              <span data-reveal="lines" className="font-display block text-4xl uppercase md:text-6xl">
                See phù hợp
              </span>
              <span data-reveal="lines" className="heading-bold block text-3xl md:text-5xl">
                với hai bạn nếu…
              </span>
            </h2>
            <ul className="mt-12 space-y-8">
              {audiences.map((a, i) => (
                <li key={a.id} data-reveal="up" data-delay={i * 0.1}>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.18em]">{a.title}</h3>
                    <p className="mt-2 max-w-md text-[0.92rem] leading-relaxed text-paper/65">{a.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {a.services.map((t) => (
                        <span key={t} className="rounded-full border border-paper/25 px-3 py-1 text-[0.62rem] uppercase tracking-[0.15em] text-paper/80">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative min-h-[420px] overflow-hidden lg:min-h-full">
            <div data-parallax="0.1" className="absolute inset-0">
              <Image quality={85} src="/images/concepts/classic-02.webp" alt="Cặp đôi giữa bữa tiệc champagne concept Classic Noir" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-transparent lg:bg-gradient-to-r lg:from-ink/80" />
          </div>
        </div>
      </div>
    </section>
  );
}
