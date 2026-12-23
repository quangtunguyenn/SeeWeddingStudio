import { audiences, concepts, dresses, faqs, momentImages, processSteps, services } from "@/data/content";

/**
 * Lớp truy cập dữ liệu (data access layer).
 * Hiện đọc từ file tĩnh; khi có backend chỉ cần thay phần thân hàm
 * bằng truy vấn DB hoặc fetch API — chữ ký hàm giữ nguyên.
 */
export async function getHomeContent() {
  return { services, audiences, concepts, dresses, processSteps, faqs, momentImages };
}

export type HomeContent = Awaited<ReturnType<typeof getHomeContent>>;
