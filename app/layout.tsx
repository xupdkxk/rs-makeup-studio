import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://xupdkxk.github.io/rs-makeup-studio/"),
  title: { default: "RS Makeup Studio｜自然精緻妝髮與彩妝課程", template: "%s｜RS Makeup Studio" },
  description: "RS Makeup Studio 提供精緻妝髮、專業妝髮、一對一彩妝課程與到府服務，為你設計自然、乾淨且保留個人特色的妝容。",
  keywords: ["妝髮", "彩妝造型", "彩妝課程", "到府妝髮", "RS Makeup Studio"],
  openGraph: {
    title: "RS Makeup Studio｜讓原本的你，更有自信地被看見",
    description: "自然、乾淨、精緻的客製妝髮設計與一對一彩妝課程。",
    url: "/rs-makeup-studio/", siteName: "RS Makeup Studio", locale: "zh_TW", type: "website",
    images: [{ url: "/rs-makeup-studio/images/og-image.svg", width: 1200, height: 630, alt: "RS Makeup Studio" }]
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-Hant"><body>{children}</body></html>;
}
