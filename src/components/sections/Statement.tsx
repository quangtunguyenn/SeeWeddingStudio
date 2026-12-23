"use client";

import Image from "next/image";
import { gsap, MQ } from "@/lib/gsap";
import { useReveal } from "@/hooks/useReveal";
import { rewindPinned } from "@/lib/scroll-control";
import { ArchLines, Sparkle, WaveDivider } from "@/components/ui/Ornaments";

/**
 * Lời hứa của studio đè trên ảnh cover "the Romance memories".
 * Nhịp cuộn: khung mở rộng → ảnh hiện rõ với lớp phủ nhẹ → lớp phủ đậm dần khi từng chữ sáng lên,
 * để cả ảnh lẫn câu chữ đều được "nhìn" trọn vẹn. Ảnh neo giữa: chỉ cắt lề trắng hai bên, không cắt người.
 */
export function Statement() {
  const ref = useReveal<HTMLElement>((el) => {
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      const frame = el.querySelector("[data-frame]");
      gsap.fromTo(frame, { clipPath: "inset(12% 8% 12% 8% round 2rem)" }, {
        clipPath: "inset(0% 0% 0% 0% round 0rem)", ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true },
      });
      gsap.fromTo(el.querySelector("[data-cover-img]"), { scale: 1.15 }, {
        scale: 1, ease: "none", transformOrigin: "50% 50%",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.fromTo(el.querySelector("[data-shade]"), { opacity: 0.25 }, {
        opacity: 1, ease: "none",
        // Lớp phủ đậm dần trong lúc ảnh đi vào màn hình — xong trước khi section được ghim
        scrollTrigger: { trigger: el, start: "top 85%", end: "top 15%", scrub: true },
      });
      // Ngôi sao, nhãn và câu trích hiện lên (mờ) trước khi ghim
      gsap.fromTo(el.querySelectorAll("[data-fade]"), { autoAlpha: 0, y: 30 }, {
        autoAlpha: 1, y: 0, stagger: 0.15, ease: "none",
        scrollTrigger: { trigger: el, start: "top 70%", end: "top 10%", scrub: true },
      });
      // Ghim section khi chạm đỉnh màn hình: cả đoạn trích luôn nằm trọn trong khung hình trong lúc
      // từng chữ sáng dần, rồi chữ ký hiện ra. Cuộn ngược lên thì tua nhanh như các section ghim khác.
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", end: "+=90%", pin: true, scrub: true, anticipatePin: 1, onEnterBack: rewindPinned },
        })
        .fromTo(el.querySelectorAll("[data-word]"), { opacity: 0.14 }, { opacity: 1, stagger: 0.1, duration: 0.5 })
        .fromTo(el.querySelector("[data-sign]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.2 })
        .to({}, { duration: 1 });
    });
    return () => mm.revert();
  });

  const quote =
    "Chúng tôi không chỉ chụp một bức ảnh đẹp — chúng tôi giữ lại cảm xúc thật của hai bạn, để hai mươi năm sau nhìn lại vẫn thấy tim mình rung lên như ngày đầu.";

  return (
    <section ref={ref} className="relative bg-paper" aria-label="Lời hứa của See">
      <div data-frame className="relative min-h-svh overflow-hidden bg-white text-paper">
        <div data-cover-img className="absolute inset-0">
          <Image
            src="/images/brand/cover.webp"
            alt="The Romance memories — bộ ảnh cưới concept trắng tinh khôi của See Wedding Studio"
            fill
            quality={90}
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "50% 50%" }}
          />
        </div>
        {/* Lớp phủ: nền tối mềm + vignette, đậm dần theo cuộn */}
        <div
          data-shade
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(18_17_16/0.68)_0%,rgb(18_17_16/0.78)_55%,rgb(18_17_16/0.9)_100%)]"
        />
        <div className="relative mx-auto flex min-h-svh max-w-5xl flex-col items-center justify-center px-6 pb-16 pt-24 text-center">
          <Sparkle data-fade className="animate-twinkle h-10 w-10 text-paper" />
          <p data-fade className="eyebrow mt-8 text-paper/75">
            Lời hứa của See
          </p>
          <blockquote data-fade className="mt-8 text-[1.7rem] font-extrabold uppercase leading-[1.15] tracking-[0.01em] [text-shadow:0_2px_24px_rgb(18_17_16/0.35)] sm:text-4xl md:text-[2.7rem] lg:text-[3.1rem]">
            &ldquo;
            {quote.split(" ").map((w, i) => (
              <span key={i} data-word className="inline-block whitespace-pre">
                {w}{" "}
              </span>
            ))}
            &rdquo;
          </blockquote>
          <p data-sign className="font-display mt-10 text-3xl text-paper/90 md:text-4xl">
            — See Wedding Studio
          </p>
        </div>
        <ArchLines className="absolute bottom-0 left-8 h-40 w-28 text-paper/30 md:left-16" />
        <WaveDivider className="absolute inset-x-0 -bottom-px h-12 w-full text-ivory md:h-20" />
      </div>
    </section>
  );
}
