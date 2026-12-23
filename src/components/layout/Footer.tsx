import Image from "next/image";
import { navLinks, site } from "@/data/site";
import { momentImages } from "@/data/content";
import { FacebookIcon, PhoneIcon, ZaloIcon } from "@/components/icons";
import { LogoSeal } from "@/components/ui/Logo";
import { Sparkle } from "@/components/ui/Ornaments";

export function Footer() {
  const strip = momentImages.slice(0, 6);
  return (
    <footer className="relative bg-ink text-paper">
      {/* Dải ảnh (như template) */}
      <div className="grid grid-cols-3 md:grid-cols-6">
        {strip.map((img, i) => (
          <div key={img.src} className={`group relative aspect-[3/4] overflow-hidden ${i > 2 ? "hidden md:block" : ""}`}>
            <Image quality={85} src={img.src} alt="" fill sizes="(min-width:768px) 17vw, 33vw" className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
          </div>
        ))}
      </div>

      <div className="speckle relative">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <LogoSeal id="seal-footer" className="h-24 w-24 ring-8 ring-ink md:h-28 md:w-28" />
        </div>

        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-10 pt-24 md:grid-cols-[1.3fr_1fr_1fr] md:px-10">
          <div>
            <p className="font-display text-4xl md:text-5xl">See Wedding Studio</p>
            <p className="mt-4 max-w-sm text-sm uppercase leading-relaxed tracking-[0.08em] text-paper/70">
              Studio ảnh cưới tại {site.city} — chụp ảnh cưới studio & ngoại cảnh, váy cưới, makeup cô dâu, ảnh ngày cưới & gia đình.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href={site.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-paper/25 hover:bg-paper hover:text-ink">
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a href={`tel:${site.phone}`} aria-label="Gọi điện" className="grid h-10 w-10 place-items-center rounded-full border border-paper/25 hover:bg-paper hover:text-ink">
                <PhoneIcon className="h-4 w-4" />
              </a>
              <a href={site.zalo} target="_blank" rel="noreferrer" aria-label="Zalo" className="block h-10 w-10">
                <ZaloIcon tone="light" className="h-full w-full" />
              </a>
            </div>
          </div>

          <nav aria-label="Liên kết chân trang">
            <p className="eyebrow text-[0.58rem] text-taupe">Khám phá</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-paper/80">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-paper">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#dat-lich" className="hover:text-paper">Đặt lịch</a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-[0.58rem] text-taupe">Liên hệ</p>
            <a href={`tel:${site.phone}`} className="font-display mt-4 block text-3xl hover:text-taupe">
              {site.phoneDisplay}
            </a>
            <p className="mt-3 text-sm text-paper/60">{site.address}</p>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-paper/10 px-6 py-6 text-[0.6rem] uppercase tracking-[0.2em] text-paper/45 md:flex-row md:px-10">
          <p>© {site.copyrightYear} {site.name}. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <Sparkle className="h-2.5 w-2.5" /> Lưu giữ yêu thương trọn khung hình
          </p>
        </div>
      </div>
    </footer>
  );
}
