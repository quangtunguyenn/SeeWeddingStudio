"use client";

import { useReveal } from "@/hooks/useReveal";
import { site } from "@/data/site";
import { ClockIcon, FacebookIcon, PhoneIcon, PinIcon, ZaloIcon } from "@/components/icons";
import { Sparkle } from "@/components/ui/Ornaments";

export function Contact() {
  const ref = useReveal<HTMLElement>();

  const items = [
    { icon: <PhoneIcon className="h-5 w-5" />, label: "Hotline", value: site.phoneDisplay, href: `tel:${site.phone}` },
    { icon: <ZaloIcon className="h-6 w-6" />, label: "Zalo", value: site.phoneDisplay, href: site.zalo, external: true },
    { icon: <FacebookIcon className="h-5 w-5" />, label: "Facebook", value: "facebook.com/seewedding.vn", href: site.facebook, external: true },
    { icon: <PinIcon className="h-5 w-5" />, label: "Địa chỉ", value: site.address, href: site.googleMaps, external: true },
    { icon: <ClockIcon className="h-5 w-5" />, label: "Giờ đón khách", value: site.hours },
  ];

  return (
    <section ref={ref} id="lien-he" className="cv-auto relative bg-paper pb-24 pt-14 md:pb-32 md:pt-20">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="min-w-0">
          <p data-reveal="up" className="eyebrow text-taupe">Liên hệ</p>
          <h2 className="mt-5">
            <span data-reveal="lines" className="font-display block text-5xl uppercase md:text-7xl">Ghé thăm</span>
            <span data-reveal="lines" className="heading-bold block text-4xl md:text-6xl">See Wedding</span>
          </h2>
          <ul data-reveal="stagger" className="mt-12 divide-y divide-line border-y border-line">
            {items.map((it) => {
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-ink">{it.icon}</span>
                  <span className="min-w-0">
                    <span className="eyebrow block text-[0.55rem] text-mute">{it.label}</span>
                    <span className="mt-1 block truncate text-[0.95rem] font-medium">{it.value}</span>
                  </span>
                </>
              );
              return (
                <li key={it.label}>
                  {it.href ? (
                    <a
                      href={it.href}
                      {...(it.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="flex items-center gap-5 py-5 transition-transform duration-500 hover:translate-x-2"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-5 py-5">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div data-reveal="img" className="relative min-h-[380px] min-w-0 overflow-hidden rounded-t-[12rem] bg-ivory md:min-h-[520px] lg:rounded-t-[20rem]">
          <iframe
            title="Bản đồ See Wedding Studio"
            src={site.mapEmbed}
            className="absolute inset-0 h-full w-full grayscale-[85%] contrast-[1.05]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a
            href={site.googleMaps}
            target="_blank"
            rel="noreferrer"
            className="absolute bottom-5 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap bg-ink px-5 py-3 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-paper shadow-xl hover:bg-smoke"
          >
            <Sparkle className="h-3 w-3 text-taupe" /> Chỉ đường Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
