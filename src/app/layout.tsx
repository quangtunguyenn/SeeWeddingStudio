import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "vietnamese"],
  // Chỉ dùng qua utility font-display (italic 300) → tải đúng 1 kiểu, giảm số file font & số lần layout lại
  weight: "300",
  style: "italic",
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "vietnamese"],
  // Không khai báo weight → dùng bản variable font (1 file cho mọi độ đậm 400–800)
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? site.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — Chụp ảnh cưới, váy cưới, makeup tại ${site.city}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: ["chụp ảnh cưới Bắc Giang", "studio ảnh cưới", "váy cưới Bắc Giang", "áo dài cưới", "makeup cô dâu", "ảnh ngày cưới", "See Wedding"],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: site.name,
    title: `${site.name} — Lưu giữ yêu thương trọn khung hình`,
    description: site.description,
    images: [{ url: "/images/concepts/garden-02.webp", width: 1067, height: 1600, alt: site.name }],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#121110",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.description,
  telephone: site.phone,
  url: siteUrl,
  image: `${siteUrl}/images/concepts/garden-02.webp`,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "VN" },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  sameAs: [site.facebook],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${cormorant.variable} ${montserrat.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Đánh dấu JS sẵn sàng để ẩn phần tử chờ hiệu ứng (tránh nháy nội dung) */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
