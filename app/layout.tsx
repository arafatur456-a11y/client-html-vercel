import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Reem_Kufi } from "next/font/google";
import "./globals.css";

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-plex-arabic",
});

const reemKufi = Reem_Kufi({
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-reem-kufi",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "مشروع شط",
  description:
    "مشروع شط من وسم العقارية: 30 شقة وروف بتشطيبات فاخرة للبيع على الخارطة في حي اللؤلؤ، أبحر الشمالية، جدة.",
  icons: { icon: "/images/brand/wasm-symbol.png" },
  openGraph: {
    title: "مشروع شط · وسم العقارية",
    description: "امتلك شقة أحلامك في جدة: شقق وروفات بتشطيبات فاخرة في أبحر الشمالية.",
    locale: "ar_SA",
    type: "website",
    images: ["/images/renders/building-front.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1A4D63",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${plexArabic.variable} ${reemKufi.variable}`}>
      <body>{children}</body>
    </html>
  );
}
