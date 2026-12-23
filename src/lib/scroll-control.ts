"use client";

import type Lenis from "lenis";
import { ScrollTrigger } from "@/lib/gsap";

/** Sự kiện yêu cầu mọi section đang dựng trễ (useReveal) dựng hiệu ứng ngay lập tức. */
export const INIT_ALL_EVENT = "see:init-all";

/**
 * Giữ tham chiếu Lenis ngoài React để các hiệu ứng GSAP dùng được,
 * và đánh dấu khi trang đang tự cuộn (bấm menu, tua ngược) để không chồng lệnh.
 */
let lenis: Lenis | null = null;
let auto = false;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};
export const getLenis = () => lenis;
export const isAutoScrolling = () => auto;

/**
 * Chuẩn bị trước khi nhảy tới một anchor: render thật các section `cv-auto`, dựng ngay hiệu ứng của
 * các section còn dựng trễ (gồm cả pin — làm thay đổi chiều cao trang) rồi tính lại ScrollTrigger,
 * để vị trí đích luôn chính xác. Chỉ chạy một lần.
 */
let prepared = false;
export function renderAllSections() {
  if (prepared) return;
  prepared = true;
  document.documentElement.classList.add("cv-off");
  window.dispatchEvent(new Event(INIT_ALL_EVENT));
  ScrollTrigger.refresh();
}

export function autoScrollTo(target: number | HTMLElement, duration = 1.4) {
  if (!lenis) return false;
  renderAllSections();
  auto = true;
  lenis.scrollTo(target, {
    duration,
    force: true,
    easing: (t) => 1 - Math.pow(1 - t, 4),
    onComplete: () => {
      auto = false;
    },
  });
  // Phòng khi onComplete không được gọi (bị huỷ giữa chừng)
  window.setTimeout(() => {
    auto = false;
  }, duration * 1000 + 300);
  return true;
}

/**
 * Dùng cho onEnterBack của ScrollTrigger có pin: khi người dùng cuộn ngược vào vùng ghim,
 * tua nhanh về đầu vùng thay vì bắt cuộn lại toàn bộ chu trình.
 */
export function rewindPinned(self: ScrollTrigger) {
  if (!lenis || auto) return;
  auto = true;
  lenis.scrollTo(self.start, {
    duration: 1.1,
    lock: true,
    force: true,
    easing: (t) => 1 - Math.pow(1 - t, 3),
    onComplete: () => {
      auto = false;
    },
  });
  window.setTimeout(() => {
    auto = false;
  }, 1500);
}
