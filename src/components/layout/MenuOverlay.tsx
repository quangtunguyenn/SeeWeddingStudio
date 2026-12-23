"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { navLinks, site } from "@/data/site";
import { scrollToHash, useLenis } from "@/components/providers/SmoothScroll";
import { gsap, useGSAP } from "@/lib/gsap";
import { CloseIcon, FacebookIcon, PhoneIcon } from "@/components/icons";
import { ArchLines, Sparkle } from "@/components/ui/Ornaments";
import { Logo } from "@/components/ui/Logo";

const extra = [{ href: "#dat-lich", label: "Đặt lịch" }];

export function MenuOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const lenis = useLenis();
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);
  const build = useRef<(() => void) | null>(null);

  // Timeline chỉ được dựng ở lần mở menu đầu tiên (không tốn công lúc tải trang)
  useGSAP(
    (_ctx, contextSafe) => {
      build.current = contextSafe!(() => {
        if (tl.current) return;
        tl.current = gsap
          .timeline({ paused: true, defaults: { ease: "expo.inOut" } })
          .set(root.current, { autoAlpha: 1 })
          .fromTo(
            root.current,
            { clipPath: "circle(0% at 3rem 2rem)" },
            { clipPath: "circle(150% at 3rem 2rem)", duration: 1.1 },
          )
          .from(
            "[data-menu-link]",
            { yPercent: 110, duration: 0.9, stagger: 0.06, ease: "expo.out" },
            "-=0.45",
          )
          .from(
            "[data-menu-img]",
            { clipPath: "inset(0 0 100% 0)", duration: 1.1 },
            "-=1",
          )
          .from(
            "[data-menu-fade]",
            {
              autoAlpha: 0,
              y: 20,
              stagger: 0.05,
              duration: 0.6,
              ease: "power2.out",
            },
            "-=0.6",
          );
      });
    },
    { scope: root },
  );

  useEffect(() => {
    if (open) build.current?.();
    if (!tl.current) return;
    if (open) {
      lenis?.stop();
      tl.current.timeScale(1).play();
    } else {
      lenis?.start();
      tl.current.timeScale(1.6).reverse();
    }
  }, [open, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onClose();
    setTimeout(() => scrollToHash(lenis, href), 450);
  };

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!open}
      data-lenis-prevent
      className="speckle invisible fixed inset-0 z-[60] overflow-y-auto bg-ink text-paper"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Đóng menu"
        className="fixed left-4 top-0 z-10 flex h-[4.5rem] w-14 items-end justify-center rounded-b-full bg-paper pb-4 text-ink md:left-8 md:h-20 md:w-16"
      >
        <CloseIcon className="h-6 w-6" />
      </button>

      <div className="mx-auto grid min-h-full max-w-7xl grid-cols-1 gap-12 px-6 pb-12 pt-28 md:px-12 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:pt-16">
        <nav>
          <div data-menu-fade className="mb-10 flex items-center gap-4">
            <Logo light className="h-16 w-16 md:h-20 md:w-20" />
            <span className="h-10 w-px bg-paper/20" />
            <span className="eyebrow text-[0.6rem] leading-relaxed text-taupe">
              Wedding Studio
              <br />
              {site.city}
            </span>
          </div>
          <ul className="space-y-1 md:space-y-2">
            {[...navLinks, ...extra].map((l) => (
              <li key={l.href} className="overflow-hidden">
                <a
                  data-menu-link
                  href={l.href}
                  onClick={(e) => go(e, l.href)}
                  className="group block py-1"
                >
                  <span className="font-display inline-block text-[2.6rem] transition-all duration-500 group-hover:translate-x-3 group-hover:text-taupe sm:text-6xl lg:text-7xl">
                    {l.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap items-center gap-6 text-sm">
            <a
              data-menu-fade
              href={`tel:${site.phone}`}
              className="flex items-center gap-2 hover:text-taupe"
            >
              <PhoneIcon className="h-4 w-4" /> {site.phoneDisplay}
            </a>
            <a
              data-menu-fade
              href={site.facebook}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-taupe"
            >
              <FacebookIcon className="h-4 w-4" /> facebook.com/seewedding.vn
            </a>
          </div>
        </nav>

        <div className="relative hidden lg:block">
          <div
            data-menu-img
            className="relative ml-auto aspect-[3/4] w-[78%] overflow-hidden rounded-t-full"
          >
            <Image
              quality={85}
              src="/images/concepts/garden-02.webp"
              alt=""
              fill
              sizes="30vw"
              className="object-cover"
            />
          </div>
          <ArchLines
            data-menu-fade
            className="absolute -left-2 bottom-6 h-44 w-28 text-paper/40"
          />
          <Sparkle
            data-menu-fade
            className="animate-twinkle absolute right-[-1rem] top-10 h-10 w-10 text-taupe"
          />
          <p
            data-menu-fade
            className="font-display absolute bottom-10 left-0 max-w-[14rem] text-3xl"
          >
            Lưu giữ khoảnh khắc đẹp nhất của hai bạn.
          </p>
        </div>
      </div>
    </div>
  );
}
