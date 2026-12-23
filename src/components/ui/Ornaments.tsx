import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

/** Ngôi sao 4 cánh lấp lánh — motif chính của template */
export function Sparkle({ className = "", ...props }: P) {
  return (
    <svg viewBox="0 0 40 40" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path d="M20 0c.9 9.6 3.4 15.4 7.1 17.6 2.3 1.4 6.6 2.2 12.9 2.4-6.3.2-10.6 1-12.9 2.4C23.4 24.6 20.9 30.4 20 40c-.9-9.6-3.4-15.4-7.1-17.6C10.6 21 6.3 20.2 0 20c6.3-.2 10.6-1 12.9-2.4C16.6 15.4 19.1 9.6 20 0Z" />
    </svg>
  );
}

/** Các vòm cung lồng nhau (arch lines) */
export function ArchLines({ className = "", ...props }: P) {
  return (
    <svg viewBox="0 0 120 180" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true" className={className} {...props}>
      {[0, 10, 20, 30].map((o) => (
        <path key={o} d={`M${10 + o} 180V${60 + o * 0.2}a${50 - o} ${50 - o} 0 0 1 ${100 - o * 2} 0V180`} />
      ))}
    </svg>
  );
}

/** Mũi tên vẽ tay cong */
export function CurlyArrow({ className = "", ...props }: P) {
  return (
    <svg viewBox="0 0 120 90" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true" className={className} {...props}>
      <path d="M6 70c18-4 30-14 34-30 3-12-8-18-14-10-7 10 6 24 24 22 22-2 40-22 52-44" />
      <path d="M94 6l8 2-1 9" />
    </svg>
  );
}

/** Đường sóng chuyển section (giống mép giấy xé của template) */
export function WaveDivider({ className = "", flip = false, ...props }: P & { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
      {...props}
    >
      <path
        fill="currentColor"
        d="M0 34c58-10 108 14 176 10s116-30 194-26 120 34 204 30 132-36 214-30 126 30 204 26 142-28 222-24 114 22 168 16 46-6 58-8V80H0Z"
      />
    </svg>
  );
}
