import { THEME_SCRIPT } from "@/components/ThemeToggle";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { IBM_Plex_Sans_Arabic, Reem_Kufi } from "next/font/google";
import { LANGS, type Lang } from "@/lib/data";
import { LangProvider } from "@/components/LangContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import BackToTop from "@/components/BackToTop";
import "leaflet/dist/leaflet.css";
import "./globals.css";

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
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
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

const META: Record<Lang, { title: string; description: string; og: string }> = {
  ar: {
    title: "مشروع شط · وسم العقارية",
    description: "مشروع شط من وسم العقارية: 32 شقة وروف بتشطيبات فاخرة، قيد التطوير في حي الياقوت، أبحر الشمالية، جدة.",
    og: "ar_SA",
  },
  en: {
    title: "Shatt · Wasm Real Estate",
    description: "Shatt by Wasm Real Estate: 32 apartments and roof homes with premium finishes, under development in Al-Yaqout, North Obhur, Jeddah.",
    og: "en_US",
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const m = META[(lang as Lang) in META ? (lang as Lang) : "ar"];
  return {
    metadataBase: new URL(siteUrl),
    title: { default: m.title, template: `%s · ${m.title}` },
    description: m.description,
    icons: { icon: "/images/brand/wasm-symbol.png" },
    alternates: { canonical: `/${lang}`, languages: { ar: "/ar", en: "/en", "x-default": "/ar" } },
    openGraph: { title: m.title, description: m.description, locale: m.og, type: "website", images: ["/images/renders/building-front.webp"] },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1A4D63",
};

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} data-scroll-behavior="smooth" className={`${plexArabic.variable} ${reemKufi.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <LangProvider lang={lang as Lang}>
          <a className="skip" href="#main">{lang === "ar" ? "انتقل إلى المحتوى" : "Skip to content"}</a>
          <Navbar />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <BackToTop />
          <Motion />
        </LangProvider>
      </body>
    </html>
  );
}
