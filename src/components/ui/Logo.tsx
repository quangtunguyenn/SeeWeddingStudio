import Image from "next/image";

/** Logo "See" — mặc định màu than; `light` để dùng trên nền tối. */
export function Logo({ light = false, className = "", priority = false }: { light?: boolean; className?: string; priority?: boolean }) {
  return (
    <Image
      src="/images/brand/logo.png"
      alt="See Wedding Studio"
      width={512}
      height={512}
      priority={priority}
      className={`${className} object-contain ${light ? "invert" : ""}`}
    />
  );
}

/** Con dấu tròn có vòng chữ xoay — đặt giữa thanh điều hướng (lấy cảm hứng từ template). */
export function LogoSeal({ className = "", light = true, id = "seal" }: { className?: string; light?: boolean; id?: string }) {
  const text = "SEE WEDDING · STUDIO · BẮC GIANG · ";
  return (
    <span className={`relative grid place-items-center rounded-full ${light ? "bg-ink text-paper" : "bg-paper text-ink"} ${className}`}>
      <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id={id} d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
        </defs>
        <text fontSize="7.4" letterSpacing="2.1" fill="currentColor" style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <Logo light={light} className="relative h-[46%] w-[46%]" />
    </span>
  );
}
