"use client";

/** Tín hiệu đơn giản: preloader xong thì hero mới chạy intro. */
const EVENT = "see:intro-done";
let done = false;

export function markIntroDone() {
  done = true;
  window.dispatchEvent(new Event(EVENT));
}

export function onIntroDone(cb: () => void) {
  if (done) {
    cb();
    return () => {};
  }
  window.addEventListener(EVENT, cb, { once: true });
  return () => window.removeEventListener(EVENT, cb);
}
