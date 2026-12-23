"use client";

import { useEffect, useState } from "react";
import { scrollToHash, useLenis } from "@/components/providers/SmoothScroll";
import { LogoSeal } from "@/components/ui/Logo";
import { MenuOverlay } from "@/components/layout/MenuOverlay";

const left = [
  { href: "#dich-vu", label: "Dịch vụ" },
  { href: "#concept", label: "Concept" },
  { href: "#kho-vay", label: "Kho váy cưới" },
];
const right = [
  { href: "#quy-trinh", label: "Quy trình" },
  { href: "#hoi-dap", label: "Hỏi đáp" },
  { href: "#lien-he", label: "Liên hệ" },
];

export function Header() {
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToHash(lenis, href);
  };

  const linkCls = `eyebrow relative py-2 text-[0.62rem] transition-colors ${scrolled ? "text-paper/85 hover:text-paper" : "text-ink/75 hover:text-ink"} after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100`;

  return (
    <>
      {/* Badge ME/NU — giống template */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Mở menu"
        className={`group fixed left-4 top-0 z-50 flex h-[4.5rem] w-14 flex-col items-center justify-end rounded-b-full bg-ink pb-3 text-paper shadow-lg transition-transform duration-500 ease-[var(--ease-luxe)] md:left-8 md:h-20 md:w-16 lg:hidden`}
      >
        <span className="font-display text-lg leading-[0.85] not-italic md:text-xl">
          <span className="block italic transition-transform duration-500 group-hover:-translate-x-0.5">ME</span>
          <span className="block italic transition-transform duration-500 group-hover:translate-x-0.5">NU</span>
        </span>
      </button>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-700 ease-[var(--ease-luxe)] ${scrolled ? "bg-ink/92 backdrop-blur-md" : "bg-transparent"}`}
      >
        <nav className={`mx-auto flex max-w-7xl items-center justify-center gap-10 px-24 transition-all duration-700 ${scrolled ? "h-16" : "h-24"}`}>
          <ul className="hidden flex-1 items-center justify-end gap-6 lg:flex xl:gap-9">
            {left.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={(e) => go(e, l.href)} className={linkCls}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#trang-chu" onClick={(e) => go(e, "#trang-chu")} aria-label="See Wedding · Studio · Bắc Giang — về đầu trang" className="relative">
            <LogoSeal id="seal-header" className={`transition-all duration-700 ${scrolled ? "h-14 w-14 translate-y-3 md:h-16 md:w-16" : "h-20 w-20 translate-y-6 md:h-24 md:w-24"}`} />
          </a>
          <ul className="hidden flex-1 items-center gap-6 lg:flex xl:gap-9">
            {right.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={(e) => go(e, l.href)} className={linkCls}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#dat-lich"
          onClick={(e) => go(e, "#dat-lich")}
          className={`font-display absolute right-4 top-1/2 -translate-y-1/2 border border-paper/30 bg-ink px-4 py-2 text-base text-paper transition-colors hover:bg-paper hover:text-ink md:right-8 md:px-5`}
        >
          Đặt lịch
        </a>
      </header>

      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}
