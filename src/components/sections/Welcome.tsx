"use client";

import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";
import { scrollToHash, useLenis } from "@/components/providers/SmoothScroll";
import { ArchLines, Sparkle, WaveDivider } from "@/components/ui/Ornaments";

const toc = [
  { href: "#dich-vu", label: "Dịch vụ của See" },
  { href: "#concept", label: "Bộ sưu tập concept" },
  { href: "#kho-vay", label: "Kho váy cưới" },
  { href: "#quy-trinh", label: "Quy trình làm việc" },
  { href: "#hoi-dap", label: "Câu hỏi thường gặp" },
  { href: "#dat-lich", label: "Đặt lịch & liên hệ" },
];

export function Welcome() {
  const lenis = useLenis();
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} id="gioi-thieu" className="relative">
      {/* ---------- Mục lục (nền tối) ---------- */}
      <div className="speckle relative bg-coal pb-36 pt-28 text-paper md:pb-48 md:pt-36">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 md:px-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div>
            <h2 data-reveal="lines" className="font-display text-5xl uppercase md:text-7xl">
              Hành trình
              <br />
              của hai bạn
            </h2>
            <ol className="mt-12 grid gap-x-12 sm:grid-cols-2" data-reveal="stagger">
              {toc.map((t, i) => (
                <li key={t.href}>
                  <a
                    href={t.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToHash(lenis, t.href);
                    }}
                    className="group flex items-center gap-3 border-b border-paper/25 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition-colors hover:border-paper"
                  >
                    <span className="text-taupe">{i + 1} |</span>
                    <span className="transition-transform duration-500 group-hover:translate-x-2">{t.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative mx-auto w-[68%] max-w-xs lg:mt-6 lg:w-full">
            <div data-reveal="img" className="relative aspect-[3/4.4] overflow-hidden rounded-[2.5rem]">
              <Image quality={85} src="/images/concepts/garden-07.webp" alt="Cô dâu chú rể concept White Garden" fill sizes="(min-width:1024px) 320px, 60vw" className="object-cover" />
            </div>
            <ArchLines className="absolute -bottom-10 -left-14 h-40 w-28 text-paper/50" />
            <div data-reveal="up" data-delay="0.3" className="absolute -bottom-16 -right-10 w-[45%] overflow-hidden rounded-2xl border-4 border-coal md:-right-16">
              <div className="relative aspect-[3/4]">
                <Image quality={85} src="/images/concepts/classic-03.webp" alt="" fill sizes="160px" className="object-cover" />
              </div>
            </div>
            <Sparkle className="animate-twinkle absolute -right-6 -top-6 h-9 w-9 text-taupe" />
          </div>
        </div>
        <WaveDivider className="absolute inset-x-0 -bottom-px h-16 w-full text-ivory md:h-24" />
      </div>

      {/* ---------- Lời chào (nền ivory) ---------- */}
      <div className="relative bg-ivory pb-24 pt-20 md:pb-32 md:pt-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:px-10 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <div data-reveal="img" className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <div data-parallax="0.08" className="absolute inset-0">
                <Image quality={85} src="/images/concepts/sen-02.webp" alt="Cặp đôi áo dài concept Hạ Sen" fill sizes="(min-width:1024px) 45vw, 90vw" className="object-cover" />
              </div>
            </div>
            <p className="font-display absolute -bottom-6 left-6 bg-ivory px-4 py-2 text-2xl md:text-3xl">trọn vẹn yêu thương</p>
          </div>

          <div className="order-1 lg:order-2">
            <p data-reveal="lines" className="font-display text-5xl uppercase md:text-6xl">Xin chào!</p>
            <h2 data-reveal="lines" data-delay="0.1" className="heading-bold mt-2 text-4xl md:text-5xl">
              Rất vui được
              <br />
              gặp hai bạn.
            </h2>
            <p data-reveal="up" className="mt-8 max-w-md text-xs font-bold uppercase leading-relaxed tracking-[0.12em]">
              Mục tiêu của chúng tôi là lưu giữ ngày trọng đại của hai bạn theo cách mà hai bạn sẽ trân trọng mãi mãi.
            </p>
            <div data-reveal="up" className="mt-6 max-w-md space-y-4 text-[0.95rem] leading-relaxed text-mute">
              <p>
                See Wedding Studio là studio ảnh cưới tại Bắc Giang theo đuổi phong cách <em>tối giản, nhẹ nhàng</em>. Chúng
                tôi tin một bức ảnh cưới đẹp không cần quá cầu kỳ — chỉ cần đủ ánh sáng, đủ tinh tế và đủ chân thật để mỗi
                lần nhìn lại, hai bạn đều mỉm cười.
              </p>
              <p>
                Từ ảnh cưới studio, ngoại cảnh, váy cưới — áo dài, makeup cô dâu cho đến ảnh ngày cưới và ảnh gia đình, See
                đồng hành trọn vẹn để hai bạn chỉ cần tận hưởng.
              </p>
            </div>
            <div data-reveal="up" className="mt-10 flex items-center gap-5">
              <span className="font-display text-4xl">See Wedding</span>
              <span className="h-px flex-1 bg-line" />
              <Sparkle className="h-5 w-5 text-taupe" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
