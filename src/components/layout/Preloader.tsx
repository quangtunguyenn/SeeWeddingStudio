"use client";

import { useEffect, useState } from "react";
import { markIntroDone } from "@/lib/intro";
import { Logo } from "@/components/ui/Logo";

/** Mốc thời gian (ms tính từ lúc bắt đầu tải trang) — khớp với keyframes `pl-*` trong globals.css. */
export const PRELOADER_OPEN_MS = 1500;
const PRELOADER_END_MS = 2500;

/**
 * Màn mở đầu: logo hiện lên, đường kẻ chạy, hai tấm màn trượt mở.
 * Chạy hoàn toàn bằng CSS nên mở đúng giờ kể cả khi JS chưa tải xong (tốt cho Speed Index / LCP
 * trên mobile); JS chỉ báo cho hero bắt đầu intro và gỡ lớp phủ khỏi DOM.
 */
export function Preloader() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const now = performance.now();
    const t1 = window.setTimeout(markIntroDone, Math.max(0, PRELOADER_OPEN_MS - 150 - now));
    const t2 = window.setTimeout(() => setGone(true), Math.max(0, PRELOADER_END_MS - now));
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (gone) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <div className="pl-panel-top absolute inset-x-0 top-0 h-1/2 bg-ink" />
      <div className="pl-panel-bottom absolute inset-x-0 bottom-0 h-1/2 bg-ink" />
      <div className="pl-content absolute inset-0 grid place-items-center text-paper">
        <div className="flex flex-col items-center gap-6">
          <div className="pl-logo">
            <Logo light priority className="h-28 w-28 md:h-36 md:w-36" />
          </div>
          <span className="pl-line block h-px w-40 bg-paper/40" />
          <span className="pl-tag eyebrow text-[0.55rem] text-paper/60">Wedding Studio</span>
        </div>
      </div>
    </div>
  );
}
