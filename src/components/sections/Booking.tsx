"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { BookingRequest, BookingResult, Concept, Dress, Service, ServiceInterest } from "@/types";
import { submitBooking } from "@/services/booking";
import { onSelectDress } from "@/lib/booking-bus";
import { gsap } from "@/lib/gsap";
import { useReveal } from "@/hooks/useReveal";
import { site } from "@/data/site";
import { ArrowIcon, CheckCircleIcon, PhoneIcon, ZaloIcon } from "@/components/icons";
import { ArchLines, Sparkle, WaveDivider } from "@/components/ui/Ornaments";

type FieldErrors = Extract<BookingResult, { ok: false }>["fieldErrors"];

const NEED_ADVICE = "Cần tư vấn";
const dressGroups = [
  { id: "ao-dai", label: "Áo dài cưới" },
  { id: "vay-cuoi", label: "Váy cưới" },
] as const;
// Mũi tên nhỏ cho ô chọn (appearance-none ẩn mũi tên mặc định của trình duyệt)
const chevron: React.CSSProperties = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%23fbf9f6' stroke-opacity='.6' stroke-width='1.2'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 0.25rem center",
  backgroundSize: "0.7rem",
  paddingRight: "1.75rem",
};
const dressLabel = (d: Dress) => `${d.code} — ${d.name}`;

const empty: BookingRequest = { fullName: "", phone: "", services: [], concept: "", dress: "", preferredDate: "", message: "" };

export function Booking({ services, concepts, dresses }: { services: Service[]; concepts: Concept[]; dresses: Dress[] }) {
  const ref = useReveal<HTMLElement>();
  const [form, setForm] = useState<BookingRequest>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const dressInput = useRef<HTMLSelectElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(
    () =>
      onSelectDress((label) => {
        setForm((f) => ({ ...f, dress: label, services: f.services.includes("thue-vay") ? f.services : [...f.services, "thue-vay"] }));
        if (dressInput.current) gsap.fromTo(dressInput.current, { backgroundColor: "rgba(163,150,132,0.35)" }, { backgroundColor: "rgba(163,150,132,0)", duration: 1.6, delay: 1 });
      }),
    [],
  );

  useEffect(() => {
    if (status !== "done" || !successRef.current) return;
    const q = gsap.utils.selector(successRef);
    gsap.timeline()
      .from(successRef.current, { autoAlpha: 0, y: 30, duration: 0.8, ease: "expo.out" })
      .from(q("[data-check]"), { scale: 0, rotate: -90, duration: 0.9, ease: "back.out(2.5)" }, 0.1)
      .from(q("[data-s]"), { y: 20, autoAlpha: 0, stagger: 0.08, duration: 0.7 }, 0.3);
  }, [status]);

  const set = <K extends keyof BookingRequest>(k: K, v: BookingRequest[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors?.[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const toggleService = (id: ServiceInterest) =>
    set("services", form.services.includes(id) ? form.services.filter((s) => s !== id) : [...form.services, id]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const res = await submitBooking(form);
    if (res.ok) {
      setReference(res.reference);
      setStatus("done");
      setForm(empty);
    } else {
      setErrors(res.fieldErrors ?? {});
      setMessage(res.error);
      setStatus("error");
    }
  };

  const input =
    "w-full border-0 border-b border-paper/25 bg-transparent px-0 py-3 text-[0.95rem] text-paper placeholder:text-paper/35 transition-colors focus:border-paper focus:outline-none focus:ring-0";
  const label = "eyebrow text-[0.58rem] text-paper/60";

  return (
    <section ref={ref} id="dat-lich" className="cv-auto relative">
      {/* Dải CTA màu taupe (như template) */}
      <div className="relative bg-taupe px-6 py-5 text-center">
        <p className="inline-flex items-center gap-3 rounded-full border border-ink/60 px-6 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-ink md:px-10">
          <Sparkle className="h-3 w-3" /> Tư vấn & báo giá miễn phí <Sparkle className="h-3 w-3" />
        </p>
      </div>

      <div className="speckle relative overflow-hidden bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 md:px-10 md:py-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          {/* Cột trái */}
          <div className="relative">
            <p data-reveal="up" className="eyebrow text-taupe">Đặt lịch</p>
            <h2 className="mt-5">
              <span data-reveal="lines" className="font-display block text-5xl uppercase md:text-7xl">Hẹn gặp</span>
              <span data-reveal="lines" data-delay="0.1" className="heading-bold block text-4xl md:text-6xl">tại See nhé!</span>
            </h2>
            <p data-reveal="up" className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-paper/65">
              Để lại thông tin, See sẽ gọi lại tư vấn concept, váy cưới và lịch chụp phù hợp. Cần gấp? Gọi hoặc nhắn Zalo ngay.
            </p>
            <div data-reveal="up" className="mt-8 flex flex-wrap items-center gap-4">
              <a href={`tel:${site.phone}`} className="inline-flex items-center gap-3 bg-paper px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-taupe">
                <PhoneIcon className="h-4 w-4" /> {site.phoneDisplay}
              </a>
              <a href={site.zalo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 border border-paper/30 px-5 py-3 text-sm font-semibold transition-colors hover:bg-paper hover:text-ink">
                <ZaloIcon tone="light" className="h-6 w-6" /> Nhắn Zalo
              </a>
            </div>

            <div className="relative mt-14 hidden lg:block">
              <div data-reveal="img" className="relative aspect-[4/5] w-[70%] overflow-hidden rounded-t-full">
                <Image quality={85} src="/images/concepts/garden-03.webp" alt="Cô dâu chú rể concept White Garden" fill sizes="30vw" className="object-cover" />
              </div>
              <div data-reveal="up" data-delay="0.2" className="absolute -bottom-6 right-[8%] w-[38%] rotate-6 bg-paper p-2 pb-8 shadow-2xl">
                <div className="relative aspect-[3/4]">
                  <Image quality={85} src="/images/concepts/red-08.webp" alt="" fill sizes="180px" className="object-cover" />
                </div>
                <span className="font-display absolute bottom-2 left-0 w-full text-center text-sm text-ink">Ruby Romance</span>
              </div>
              <ArchLines className="absolute -left-8 bottom-0 h-36 w-24 text-paper/30" />
            </div>
          </div>

          {/* Form */}
          <div data-reveal="up" className="relative">
            {status === "done" ? (
              <div ref={successRef} className="flex min-h-full flex-col items-center justify-center border border-paper/15 px-6 py-20 text-center">
                <span data-check className="grid h-20 w-20 place-items-center rounded-full bg-paper text-ink">
                  <CheckCircleIcon className="h-10 w-10" />
                </span>
                <h3 data-s className="font-display mt-8 text-5xl">Cảm ơn hai bạn!</h3>
                <p data-s className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-paper/65">
                  See đã nhận yêu cầu (mã <strong className="text-paper">{reference}</strong>) và sẽ liên hệ lại trong thời gian sớm nhất.
                </p>
                <button data-s type="button" onClick={() => setStatus("idle")} className="mt-8 border-b border-paper/40 pb-1 text-[0.62rem] font-semibold uppercase tracking-[0.25em] hover:border-paper">
                  Gửi yêu cầu khác
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-9">
                <div className="grid gap-9 sm:grid-cols-2">
                  <Field label="Họ và tên *" error={errors?.fullName} labelCls={label}>
                    <input className={input} value={form.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="Nguyễn Thu Hà" autoComplete="name" required />
                  </Field>
                  <Field label="Số điện thoại / Zalo *" error={errors?.phone} labelCls={label}>
                    <input className={input} value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="09xx xxx xxx" inputMode="tel" autoComplete="tel" required />
                  </Field>
                </div>

                <fieldset>
                  <legend className={label}>Dịch vụ quan tâm *</legend>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {services.map((s) => {
                      const on = form.services.includes(s.id as ServiceInterest);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggleService(s.id as ServiceInterest)}
                          className={`rounded-full border px-4 py-2 text-xs transition-all duration-300 ${on ? "border-paper bg-paper text-ink" : "border-paper/25 text-paper/80 hover:border-paper/70"}`}
                        >
                          {s.name}
                        </button>
                      );
                    })}
                  </div>
                  {errors?.services && <p className="mt-2 text-xs text-[#f0a6a0]">{errors.services}</p>}
                </fieldset>

                <div className="grid gap-9 sm:grid-cols-2">
                  <Field label="Concept yêu thích" labelCls={label}>
                    <select className={`${input} appearance-none cursor-pointer`} style={chevron} value={form.concept} onChange={(e) => set("concept", e.target.value)}>
                      <option value="" className="bg-ink">Chưa chọn / cần tư vấn</option>
                      {concepts.map((c) => (
                        <option key={c.id} value={`${c.name} ${c.nameAccent}`} className="bg-ink">
                          {c.name} {c.nameAccent}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Ngày dự kiến" labelCls={label}>
                    <input type="date" className={input} value={form.preferredDate} onChange={(e) => set("preferredDate", e.target.value)} />
                  </Field>
                </div>

                <Field label="Mẫu váy / áo dài muốn thử" labelCls={label}>
                  <select ref={dressInput} className={`${input} appearance-none cursor-pointer`} style={chevron} value={form.dress} onChange={(e) => set("dress", e.target.value)}>
                    <option value="" className="bg-ink">Chưa chọn</option>
                    <option value={NEED_ADVICE} className="bg-ink">{NEED_ADVICE}</option>
                    {dressGroups.map((g) => (
                      <optgroup key={g.id} label={g.label} className="bg-ink">
                        {dresses
                          .filter((d) => d.category === g.id)
                          .map((d) => (
                            <option key={d.id} value={dressLabel(d)} className="bg-ink">
                              {dressLabel(d)}
                            </option>
                          ))}
                      </optgroup>
                    ))}
                  </select>
                </Field>

                <Field label="Lời nhắn" labelCls={label}>
                  <textarea rows={3} className={`${input} resize-none`} value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="Ngày cưới, địa điểm ngoại cảnh mong muốn, ngân sách…" />
                </Field>

                {status === "error" && message && <p className="text-sm text-[#f0a6a0]">{message}</p>}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group relative flex w-full items-center justify-between overflow-hidden bg-paper px-7 py-5 text-[0.7rem] font-bold uppercase tracking-[0.28em] text-ink transition-colors disabled:opacity-70"
                >
                  <span className="absolute inset-0 origin-left scale-x-0 bg-taupe transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-x-100" />
                  <span className="relative">{status === "sending" ? "Đang gửi…" : "Gửi yêu cầu đặt lịch"}</span>
                  <ArrowIcon className="relative h-5 w-5 transition-transform duration-500 group-hover:translate-x-1.5" />
                </button>
                <p className="text-center text-xs text-paper/40">Thông tin của hai bạn chỉ dùng để See liên hệ tư vấn.</p>
              </form>
            )}
          </div>
        </div>
        <WaveDivider className="absolute inset-x-0 -bottom-px h-10 w-full text-paper md:h-16" />
      </div>
    </section>
  );
}

function Field({ label, error, labelCls, children }: { label: string; error?: string; labelCls: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      {children}
      {error && <span className="mt-2 block text-xs text-[#f0a6a0]">{error}</span>}
    </label>
  );
}
