/**
 * Domain types dùng chung giữa frontend và (sau này) backend.
 * Khi tích hợp API/DB, giữ nguyên các type này làm "contract".
 */

export type ImageAsset = {
  src: string;
  alt: string;
};

export type Service = {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  image: ImageAsset;
  /** 2 ảnh phụ cho bố cục collage khi hover */
  gallery: ImageAsset[];
};

export type Audience = {
  id: string;
  title: string;
  description: string;
  services: string[];
};

export type Concept = {
  id: string;
  name: string;
  nameAccent: string;
  mood: string;
  description: string;
  tags: string[];
  tone: "dark" | "light" | "red" | "sage";
  cover: ImageAsset;
  gallery: ImageAsset[];
};

export type DressCategory = "ao-dai" | "vay-cuoi";

export type Dress = {
  id: string;
  code: string;
  name: string;
  category: DressCategory;
  style: string;
  colors: string[];
  description: string;
  images: ImageAsset[];
};

export type ProcessStep = {
  id: string;
  index: string;
  title: string;
  description: string;
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
};

export type ServiceInterest =
  | "studio"
  | "ngoai-canh"
  | "thue-vay"
  | "makeup"
  | "ngay-cuoi"
  | "gia-dinh";

export type BookingRequest = {
  fullName: string;
  phone: string;
  services: ServiceInterest[];
  concept?: string;
  dress?: string;
  preferredDate?: string;
  message?: string;
};

export type BookingResult =
  | { ok: true; reference: string }
  | { ok: false; error: string; fieldErrors?: Partial<Record<keyof BookingRequest, string>> };
