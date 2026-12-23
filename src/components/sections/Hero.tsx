"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";
import { onIntroDone } from "@/lib/intro";
import { rewindPinned } from "@/lib/scroll-control";
import { PRELOADER_OPEN_MS } from "@/components/layout/Preloader";
import { scrollToHash, useLenis } from "@/components/providers/SmoothScroll";
import { ArchLines, Sparkle } from "@/components/ui/Ornaments";
import { ArrowIcon, PhoneIcon } from "@/components/icons";
import { site } from "@/data/site";

/**
 * Hero dạng "tạp chí": bộ ba khung ảnh (vòm giữa + polaroid hai bên) đổi theo từng
 * chương concept. Ảnh chọn có đầu người nằm ở nửa trên — kết hợp neo object-position
 * phía trên nên khi cắt khung chỉ mất phần thân dưới.
 */
const chapters = [
  {
    name: "White Garden",
    note: "Studio · hoa trắng",
    center: {
      src: "/images/concepts/garden-05.webp",
      alt: "Cô dâu chú rể concept White Garden giữa vườn hoa trắng",
    },
    left: { src: "/images/concepts/garden-02.webp", alt: "" },
    right: { src: "/images/concepts/garden-08.webp", alt: "" },
  },
  {
    name: "Classic Noir",
    note: "Studio · ánh đèn rọi",
    center: {
      src: "/images/concepts/classic-06.webp",
      alt: "Cặp đôi concept Classic Noir với váy cưới trắng trên nền tối",
    },
    left: { src: "/images/concepts/classic-04.webp", alt: "" },
    right: { src: "/images/concepts/classic-15.webp", alt: "" },
  },
  {
    name: "Ruby Romance",
    note: "Studio · nền đỏ nhung",
    center: {
      src: "/images/concepts/red-08.webp",
      alt: "Cô dâu chú rể concept Ruby Romance trên nền đỏ",
    },
    left: { src: "/images/concepts/red-05.webp", alt: "" },
    right: { src: "/images/concepts/red-04.webp", alt: "" },
  },
  {
    name: "Hạ Sen",
    note: "Áo dài · sen trắng",
    center: {
      src: "/images/concepts/sen-12.webp",
      alt: "Cặp đôi áo dài concept Hạ Sen cầm bó sen",
    },
    left: { src: "/images/concepts/sen-03.webp", alt: "" },
    right: { src: "/images/concepts/sen-06.webp", alt: "" },
  },
] as const;

const DURATION = 5.2;
const pad = (n: number) => String(n).padStart(2, "0");

export function Hero() {
  const lenis = useLenis();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      const n = chapters.length;

      /* -------- Slideshow theo chương: 3 khung đổi lệch nhịp -------- */
      const slots = (["center", "left", "right"] as const).map((k) =>
        q<HTMLElement>(`[data-slot='${k}']`),
      );
      const wipes = [
        "inset(100% 0% 0% 0%)",
        "inset(0% 100% 0% 0%)",
        "inset(0% 0% 100% 0%)",
      ];
      // Trạng thái ban đầu của các slide đã viết sẵn bằng CSS (xem slot()) — không gsap.set ở đây
      // để tránh hàng loạt lần đọc/ghi style buộc trình duyệt tính lại layout lúc tải trang.
      const zoom = (el: HTMLElement) =>
        gsap.fromTo(
          el.querySelector("img"),
          { scale: 1.18 },
          {
            scale: 1,
            duration: DURATION + 1.4,
            ease: "power1.out",
            transformOrigin: "50% 0%",
          },
        );
      const progress = () =>
        gsap.fromTo(
          q("[data-progress]"),
          { scaleX: 0 },
          { scaleX: 1, duration: DURATION, ease: "none" },
        );

      let current = 0;
      const go = (next: number) => {
        const prev = current;
        current = next;
        slots.forEach((els, s) => {
          const inEl = els[next];
          const outEl = els[prev];
          gsap.set(outEl, { zIndex: 1 });
          gsap.set(inEl, { zIndex: 2 });
          gsap.fromTo(
            inEl,
            { autoAlpha: 1, clipPath: wipes[s] },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.5,
              delay: s * 0.14,
              ease: "expo.inOut",
              onComplete: () => gsap.set(outEl, { autoAlpha: 0 }),
            },
          );
          zoom(inEl);
        });
        gsap.to(q("[data-roll]"), {
          yPercent: (-100 / n) * next,
          duration: 1.1,
          ease: "expo.inOut",
        });
        progress();
      };
      const loop = gsap.delayedCall(DURATION, function tick() {
        go((current + 1) % n);
        loop.restart(true);
      });
      loop.pause();

      const startLoop = () => {
        slots.forEach((els) => zoom(els[0]));
        progress();
        loop.resume();
      };

      /* -------- Intro sau preloader -------- */
      // JS tải chậm (máy yếu) → màn mở đầu CSS đã mở và hero đang hiển thị sẵn: bỏ qua intro
      // (không tách chữ, không dựng timeline) để không nháy và không chặn luồng chính.
      const late = performance.now() > PRELOADER_OPEN_MS;
      let split: SplitText | null = null;
      let off = () => {};
      if (late) {
        gsap.delayedCall(0.3, startLoop);
      } else {
        split = SplitText.create(q("[data-hero-title]"), {
          type: "lines,chars",
          mask: "lines",
          aria: "hidden",
        });
        const intro = gsap
          .timeline({ paused: true, defaults: { ease: "expo.out" } })
          .fromTo(
            q("[data-arch-inner]"),
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.7,
              ease: "expo.inOut",
            },
          )
          .fromTo(
            q("[data-arch-inner] img"),
            { scale: 1.35 },
            { scale: 1.18, duration: 2.2, transformOrigin: "50% 0%" },
            0,
          )
          .from(
            q("[data-frame]"),
            {
              autoAlpha: 0,
              yPercent: 40,
              rotate: (i: number) => (i ? 18 : -18),
              duration: 1.5,
              stagger: 0.15,
            },
            0.55,
          )
          .from(
            split.chars,
            { yPercent: 115, duration: 1.2, stagger: 0.03 },
            0.6,
          )
          .from(
            q("[data-hero-fade]"),
            { autoAlpha: 0, y: 22, duration: 1, stagger: 0.07 },
            0.95,
          )
          .from(
            q("[data-badge]"),
            { autoAlpha: 0, scale: 0.3, rotate: -120, duration: 1.4 },
            1.05,
          )
          .add(startLoop, 1.5);
        off = onIntroDone(() => intro.play());
      }

      /* -------- Desktop: ghim & mở vòm ra toàn màn hình -------- */
      mm.add(MQ.desktop, () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=140%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            onEnterBack: rewindPinned,
          },
        });
        tl.to(
          q("[data-arch]"),
          {
            top: 0,
            bottom: 0,
            width: "100vw",
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
            duration: 1,
          },
          0,
        )
          .to(
            q("[data-title-top]"),
            { xPercent: -45, autoAlpha: 0, duration: 0.6 },
            0,
          )
          .to(
            q("[data-title-bottom]"),
            { xPercent: 45, autoAlpha: 0, duration: 0.6 },
            0,
          )
          .to(
            q("[data-frame-wrap='left']"),
            { x: "-30vw", y: "18vh", rotate: -24, duration: 0.8 },
            0,
          )
          .to(
            q("[data-frame-wrap='right']"),
            { x: "30vw", y: "-22vh", rotate: 24, duration: 0.8 },
            0,
          )
          .to(q("[data-badge]"), { scale: 0, rotate: 180, duration: 0.4 }, 0)
          .to(q("[data-hero-fade]"), { autoAlpha: 0, duration: 0.3 }, 0)
          .to(
            q("[data-watermark]"),
            { scale: 1.4, autoAlpha: 0, duration: 0.7 },
            0,
          )
          .to(q("[data-arch-shade]"), { opacity: 1, duration: 0.45 }, 0.5)
          .fromTo(
            q("[data-hero-outro] > *"),
            { autoAlpha: 0, y: 60 },
            { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.4 },
            0.65,
          );
      });

      /* -------- Mobile / tablet: trôi nhẹ khi cuộn -------- */
      mm.add(MQ.mobile, () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          })
          .to(q("[data-title-top]"), { xPercent: -18 }, 0)
          .to(q("[data-title-bottom]"), { xPercent: 18 }, 0)
          .to(q("[data-frame-wrap='left']"), { yPercent: 35, rotate: -14 }, 0)
          .to(q("[data-frame-wrap='right']"), { yPercent: -35, rotate: 14 }, 0)
          .to(q("[data-badge]"), { rotate: 200 }, 0);
      });

      /* -------- Mouse parallax cho khung phụ -------- */
      mm.add("(pointer: fine)", () => {
        const movers = q<HTMLElement>("[data-frame]").map((el, i) => ({
          x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3" }),
          y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3" }),
          f: i === 0 ? 28 : -22,
        }));
        const onMove = (e: MouseEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.x(nx * m.f);
            m.y(ny * m.f);
          });
        };
        window.addEventListener("mousemove", onMove);
        return () => window.removeEventListener("mousemove", onMove);
      });

      return () => {
        off();
        loop.kill();
        split?.revert();
      };
    },
    { scope: root },
  );

  const roll = (
    render: (c: (typeof chapters)[number], i: number) => React.ReactNode,
    cls = "",
  ) => (
    <span className={`relative block h-[1.15em] overflow-hidden ${cls}`}>
      <span data-roll className="block">
        {chapters.map((c, i) => (
          <span key={c.name} className="block h-[1.15em] leading-[1.15]">
            {render(c, i)}
          </span>
        ))}
      </span>
    </span>
  );

  const slot = (key: "center" | "left" | "right", sizes: string) =>
    chapters.map((c, i) => (
      <div
        key={c.name}
        data-slot={key}
        className="absolute inset-0 overflow-hidden"
        style={i === 0 ? { zIndex: 2 } : { visibility: "hidden", opacity: 0 }}
      >
        <Image
          src={c[key].src}
          alt={key === "center" ? c[key].alt : ""}
          fill
          priority={i === 0}
          sizes={sizes}
          quality={key === "center" ? 90 : 85}
          className="object-cover will-change-transform"
          style={{ transform: "scale(1.18)", transformOrigin: "50% 0%" }}
        />
      </div>
    ));

  return (
    <section
      ref={root}
      id="trang-chu"
      aria-label="See Wedding Studio"
      className="grain relative flex h-svh min-h-[640px] flex-col overflow-hidden bg-paper px-5 pb-5 pt-[7.6rem] text-ink md:px-10 md:pb-8 md:pt-[8.5rem] lg:block lg:p-0"
    >
      {/* Chữ "See" khổng lồ làm nền — như watermark tạp chí */}
      <span
        data-watermark
        aria-hidden="true"
        className="font-display text-outline pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[46%] select-none whitespace-nowrap text-[68vw] leading-none text-ink/[0.07] lg:text-[44vw]"
      >
        See
      </span>

      {/* Hàng trên (mobile): bộ đếm chương */}
      <div
        data-hero-fade
        className="order-0 mb-1 flex items-center justify-between lg:hidden"
      >
        <span className="eyebrow text-[0.55rem] text-mute">
          Studio ảnh cưới · {site.city}
        </span>
        <span className="eyebrow flex items-center gap-2 text-[0.55rem]">
          {roll((_, i) => pad(i + 1))}
          <span className="text-mute">/ {pad(chapters.length)}</span>
        </span>
      </div>

      {/* Tiêu đề */}
      <h1 className="contents lg:pointer-events-none lg:absolute lg:inset-0 lg:z-10 lg:block">
        <span className="sr-only">
          See Wedding Studio — chụp ảnh cưới, váy cưới, makeup cô dâu tại Bắc
          Giang.{" "}
        </span>
        <span
          data-title-top
          className="relative z-10 order-1 block lg:absolute lg:right-[calc(50%+25svh+2.2vw)] lg:top-[35%] lg:text-right"
        >
          <span
            data-hero-title
            className="font-display block text-[19vw] leading-[0.95] md:text-[14vw] lg:text-[8.6vw]"
          >
            Lưu giữ
          </span>
        </span>
        <span
          data-title-bottom
          className="relative z-10 order-3 mt-3 block lg:absolute lg:left-[calc(50%+25svh+2.4vw)] lg:top-[50%] lg:mt-0 lg:text-left"
        >
          <span
            data-hero-title
            className="heading-bold block text-[9.2vw] md:text-[8vw] lg:text-[3.5vw]"
          >
            Yêu thương
          </span>
        </span>
      </h1>

      {/* Vùng ảnh: mobile là hàng co giãn, desktop các khung định vị theo section */}
      <div className="relative order-2 mt-2 min-h-0 flex-1 lg:static lg:mt-0">
        {/* Vòm trung tâm */}
        <div
          data-arch
          className="relative mx-auto aspect-[2/3] h-full max-w-[78%] overflow-hidden rounded-b-2xl rounded-t-[999px] bg-ivory md:max-w-full lg:absolute lg:bottom-[9%] lg:left-1/2 lg:top-[16%] lg:z-[5] lg:h-auto lg:w-[50svh] lg:max-w-none lg:-translate-x-1/2 lg:rounded-b-[1.5rem] lg:rounded-t-[50svh] lg:aspect-auto"
        >
          <div data-arch-inner className="absolute inset-0">
            {slot("center", "(min-width: 1024px) 100vw, 80vw")}
            <div
              data-arch-shade
              className="absolute inset-0 z-[3] bg-gradient-to-t from-ink/85 via-ink/30 to-ink/10 opacity-0"
            />
          </div>
        </div>

        {/* Khung phụ trái */}
        <div
          data-frame-wrap="left"
          className="absolute bottom-[4%] left-0 z-[6] w-[27vw] md:w-[21vw] lg:bottom-[10%] lg:left-[8%] lg:w-[11vw] lg:max-w-[210px]"
        >
          <div
            data-frame
            className="relative aspect-[3/4] -rotate-6 overflow-hidden rounded-xl border-[5px] border-white bg-ivory shadow-[0_25px_50px_-12px_rgb(18_17_16/0.35)] lg:border-[7px]"
          >
            {slot("left", "(min-width: 1024px) 15vw, 30vw")}
          </div>
        </div>

        {/* Khung phụ phải — polaroid có tên concept */}
        <div
          data-frame-wrap="right"
          className="absolute right-0 top-[6%] z-[6] w-[24vw] md:w-[19vw] lg:right-[8%] lg:top-[17%] lg:w-[10.5vw] lg:max-w-[200px]"
        >
          <div
            data-frame
            className="relative rotate-6 bg-white p-1.5 pb-6 shadow-[0_25px_50px_-12px_rgb(18_17_16/0.35)] lg:p-2 lg:pb-9"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
              {slot("right", "(min-width: 1024px) 14vw, 28vw")}
            </div>
            <span className="font-display absolute inset-x-0 bottom-1 block text-center text-[0.8rem] lg:bottom-2 lg:text-base">
              {roll((c) => c.name)}
            </span>
          </div>
        </div>

        {/* Huy hiệu tròn xoay — nút đặt lịch */}
        <button
          type="button"
          data-badge
          onClick={() => scrollToHash(lenis, "#dat-lich")}
          aria-label="Đặt lịch tư vấn · See Wedding"
          className="group absolute bottom-[-0.5rem] right-[6%] z-[7] grid h-[5.5rem] w-[5.5rem] place-items-center rounded-full bg-ink text-paper shadow-xl md:h-28 md:w-28 lg:bottom-[13%] lg:left-[calc(50%-25svh-3.5rem)] lg:right-auto"
        >
          <svg
            viewBox="0 0 100 100"
            className="animate-spin-slow absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <path
                id="hero-badge"
                d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0"
              />
            </defs>
            <text
              fontSize="8.4"
              letterSpacing="2.6"
              fill="currentColor"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}
            >
              <textPath href="#hero-badge">
                ĐẶT LỊCH TƯ VẤN · SEE WEDDING ·{" "}
              </textPath>
            </text>
          </svg>
          <ArrowIcon className="h-5 w-5 rotate-45 transition-transform duration-500 group-hover:rotate-0" />
        </button>
      </div>

      {/* ---------- Thông tin desktop ---------- */}
      {/* Bộ đếm chương góc trái trên */}
      <div
        data-hero-fade
        className="absolute left-[6%] top-[16.5%] hidden w-[15vw] min-w-[180px] lg:block"
      >
        <p className="eyebrow text-[0.58rem] text-mute">Bộ sưu tập concept</p>
        <div className="mt-3 flex items-end gap-3">
          <span className="font-display text-5xl leading-none">
            {roll((_, i) => pad(i + 1))}
          </span>
          <span className="eyebrow mb-1 text-[0.55rem] text-mute">
            / {pad(chapters.length)}
          </span>
        </div>
        <span className="relative mt-3 block h-px w-full bg-ink/15">
          <span
            data-progress
            className="absolute inset-0 origin-left scale-x-0 bg-ink"
          />
        </span>
        <span className="eyebrow mt-3 block text-[0.55rem] text-mute">
          {roll((c) => c.note)}
        </span>
      </div>

      {/* Mô tả + CTA dưới "Yêu thương" */}
      <div
        data-hero-fade
        className="absolute left-[calc(50%+25svh+2.4vw)] top-[61%] hidden w-[min(21rem,calc(50%-25svh-5vw))] lg:block"
      >
        <p className="text-sm leading-relaxed text-mute">
          Studio ảnh cưới tại {site.city}: chụp studio &amp; ngoại cảnh, cho
          thuê váy cưới, makeup cô dâu. Nhẹ nhàng, tối giản, tinh tế.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          <button
            type="button"
            onClick={() => scrollToHash(lenis, "#concept")}
            className="group inline-flex shrink-0 items-center gap-3 whitespace-nowrap bg-ink px-5 py-3 text-[0.62rem] font-semibold uppercase tracking-[0.25em] text-paper transition-colors hover:bg-smoke"
          >
            Xem concept
            <span className="block h-px w-6 bg-current transition-all duration-500 group-hover:w-10" />
          </button>
          <a
            href={`tel:${site.phone}`}
            className="eyebrow inline-flex items-center gap-2 whitespace-nowrap text-[0.6rem] text-ink/80 hover:text-ink"
          >
            <PhoneIcon className="h-3.5 w-3.5" />
            {site.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Chữ dọc mép trái */}
      <p
        data-hero-fade
        className="eyebrow absolute left-9 top-1/2 hidden origin-center -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap text-[0.52rem] text-mute lg:block"
      >
        See Wedding Studio — {site.city}
      </p>

      {/* Gợi ý cuộn dưới vòm */}
      <div
        data-hero-fade
        className="absolute bottom-[2.2%] left-1/2 hidden -translate-x-1/2 items-center gap-3 lg:flex"
      >
        <span className="eyebrow text-[0.52rem] text-mute">
          Cuộn để khám phá
        </span>
        <span className="relative block h-px w-12 overflow-hidden bg-ink/15">
          <span className="absolute inset-y-0 left-0 w-1/2 bg-ink [animation:scroll-cue-x_1.8s_ease-in-out_infinite]" />
        </span>
      </div>

      <ArchLines
        data-hero-fade
        className="absolute bottom-0 right-[20%] hidden h-36 w-24 text-ink/15 lg:block"
      />
      <Sparkle
        data-hero-fade
        className="animate-twinkle absolute left-[27%] top-[20%] hidden h-7 w-7 text-taupe lg:block"
      />
      <Sparkle
        data-hero-fade
        className="animate-twinkle absolute right-[24%] top-[42%] hidden h-4 w-4 text-ink/60 [animation-delay:1.2s] lg:block"
      />

      {/* ---------- Mobile: CTA ---------- */}
      <div
        data-hero-fade
        className="order-4 mt-4 flex items-center gap-5 lg:hidden"
      >
        <button
          type="button"
          onClick={() => scrollToHash(lenis, "#concept")}
          className="group inline-flex items-center gap-3 bg-ink px-5 py-3 text-[0.62rem] font-semibold uppercase tracking-[0.25em] text-paper"
        >
          Xem concept
          <span className="block h-px w-5 bg-current transition-all duration-500 group-hover:w-8" />
        </button>
        <span className="font-display text-base text-mute">
          {roll((c) => c.name)}
        </span>
      </div>

      {/* Nội dung khi vòm phủ kín (desktop) */}
      <div
        data-hero-outro
        className="pointer-events-none absolute inset-0 z-20 hidden flex-col items-center justify-end pb-[14vh] text-center text-paper lg:flex [&>*]:opacity-0"
      >
        <Sparkle className="mb-6 h-8 w-8" />
        <p className="font-display text-6xl xl:text-7xl">Nơi mỗi khung hình</p>
        <p className="heading-bold mt-2 text-4xl xl:text-5xl">
          là một lời thương
        </p>
        <p className="eyebrow mt-6 text-paper/70">
          See Wedding Studio · {site.city}
        </p>
      </div>
    </section>
  );
}
