"use client";

/** Kênh sự kiện nhỏ để các section (kho váy, concept) điền sẵn lựa chọn vào form đặt lịch. */
const EVENT = "see:select-dress";

export function selectDress(label: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: label }));
}

export function onSelectDress(cb: (label: string) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<string>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}
