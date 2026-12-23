"use client";

import { useState } from "react";
import type { Faq as FaqItem } from "@/types";
import { useReveal } from "@/hooks/useReveal";
import { Sparkle } from "@/components/ui/Ornaments";

export function Faq({ faqs }: { faqs: FaqItem[] }) {
  const ref = useReveal<HTMLElement>();
  const [open, setOpen] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section ref={ref} id="hoi-dap" className="cv-auto relative bg-paper pb-24 pt-10 md:pb-32">
      <Sparkle className="animate-twinkle absolute right-[8%] top-4 h-10 w-10 text-taupe md:right-[16%]" />
      <Sparkle className="animate-twinkle absolute bottom-16 left-[8%] h-6 w-6 text-ink [animation-delay:1s]" />
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <h2 className="text-center">
          <span data-reveal="lines" className="heading-bold block text-4xl md:text-6xl">Câu hỏi</span>
          <span data-reveal="lines" className="font-display block text-4xl uppercase md:text-6xl">thường gặp</span>
        </h2>

        <dl data-reveal="stagger" className="mt-14 grid gap-x-14 md:mt-20 md:grid-cols-2">
          {faqs.map((f, i) => {
            const isOpen = open === f.id;
            return (
              <div key={f.id} className="border-b border-line">
                <dt>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${f.id}`}
                    onClick={() => setOpen(isOpen ? null : f.id)}
                    className="group flex w-full items-start gap-5 py-6 text-left"
                  >
                    <span className="font-display w-10 shrink-0 text-3xl leading-none">{String(i + 1).padStart(2, "0")}.</span>
                    <span className="flex-1 pt-1 text-sm font-semibold leading-snug">{f.question}</span>
                    <span className="relative mt-1.5 h-3 w-3 shrink-0">
                      <span className="absolute left-0 top-1/2 h-px w-full bg-ink" />
                      <span className={`absolute left-1/2 top-0 h-full w-px bg-ink transition-transform duration-500 ${isOpen ? "scale-y-0" : ""}`} />
                    </span>
                  </button>
                </dt>
                <dd
                  id={`faq-${f.id}`}
                  className={`grid transition-all duration-700 ease-[var(--ease-luxe)] ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <p className="overflow-hidden pl-15 pr-6 text-[0.92rem] leading-relaxed text-mute">
                    <span className="block pb-6">{f.answer}</span>
                  </p>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
