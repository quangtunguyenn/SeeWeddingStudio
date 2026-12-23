import type { BookingRequest, BookingResult } from "@/types";

const PHONE_RE = /^(0|\+84)(3|5|7|8|9)\d{8}$/;

/** Validate dùng chung — backend sau này có thể import lại để kiểm tra phía server. */
export function validateBooking(data: BookingRequest): BookingResult | null {
  const fieldErrors: NonNullable<Extract<BookingResult, { ok: false }>["fieldErrors"]> = {};
  if (data.fullName.trim().length < 2) fieldErrors.fullName = "Vui lòng nhập họ tên";
  if (!PHONE_RE.test(data.phone.replace(/[\s.]/g, ""))) fieldErrors.phone = "Số điện thoại chưa đúng";
  if (data.services.length === 0) fieldErrors.services = "Chọn ít nhất một dịch vụ";
  return Object.keys(fieldErrors).length ? { ok: false, error: "Vui lòng kiểm tra lại thông tin", fieldErrors } : null;
}

/**
 * Gửi yêu cầu đặt lịch.
 *
 * Hiện chưa có backend: nếu NEXT_PUBLIC_BOOKING_ENDPOINT chưa cấu hình thì
 * mô phỏng gửi thành công. Khi tích hợp, tạo Route Handler
 * `src/app/api/bookings/route.ts` và đặt NEXT_PUBLIC_BOOKING_ENDPOINT=/api/bookings.
 */
export async function submitBooking(data: BookingRequest): Promise<BookingResult> {
  const invalid = validateBooking(data);
  if (invalid) return invalid;

  const endpoint = process.env.NEXT_PUBLIC_BOOKING_ENDPOINT;
  if (!endpoint) {
    await new Promise((r) => setTimeout(r, 900));
    return { ok: true, reference: `SW${Date.now().toString().slice(-6)}` };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return (await res.json()) as BookingResult;
  } catch {
    return { ok: false, error: "Không gửi được yêu cầu, vui lòng gọi hoặc nhắn Zalo cho See." };
  }
}
