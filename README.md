# See Wedding Studio — Landing page

Next.js 16 (App Router, Turbopack) · Tailwind CSS v4 · GSAP (ScrollTrigger, SplitText, Flip) · Lenis.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Cấu trúc

```
src/
  app/                 layout (font, SEO, JSON-LD), page.tsx (server component), icon
  components/
    layout/            Header, MenuOverlay, Preloader, Footer, FloatingContact (Zalo + Phone)
    sections/          Hero, Welcome, Services, Concepts, Statement,
                       DressCollection, Process, Moments, Faq, Booking, Contact
    ui/                Logo, Lightbox, Ornaments (sparkle, arch, wave)
    providers/         SmoothScroll (Lenis + ScrollTrigger)
  data/                site.ts (thông tin DN), content.ts (dịch vụ, concept, váy, FAQ…)
  lib/                 content.ts (data access), gsap.ts, reveal.ts, intro.ts, booking-bus.ts
  services/booking.ts  validate + submit form đặt lịch
  types/               domain types dùng chung FE/BE
scripts/optimize-images.mjs   photos/ -> public/images/*.webp
```

## Tích hợp backend sau này

- **Dữ liệu**: thay thân hàm `getHomeContent()` trong `src/lib/content.ts` bằng truy vấn DB/API — component không đổi.
- **Đặt lịch**: tạo `src/app/api/bookings/route.ts` (có thể tái dùng `validateBooking`), rồi đặt
  `NEXT_PUBLIC_BOOKING_ENDPOINT=/api/bookings`. Khi chưa đặt biến này, form mô phỏng gửi thành công.
- `NEXT_PUBLIC_SITE_URL`: domain chính thức (dùng cho metadata/OG).

## Ghi chú

- Hiệu ứng **luôn chạy**, kể cả khi hệ điều hành bật "giảm chuyển động" (`MQ` trong `src/lib/gsap.ts`).
- Địa chỉ cụ thể & giờ mở cửa chưa có trong hồ sơ — cập nhật trong `src/data/site.ts`.
