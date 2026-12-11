import type { Metadata } from "next";
import { Noto_Sans_JP, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const siteUrl = "https://akashi-gyoseishoshi-office.vercel.app";
const siteName = "明石行政書士事務所";
const defaultTitle =
  "明石行政書士事務所 | 大阪府を拠点に全国対応の運送業許可・建設業許可・法人設立";
const defaultDescription =
  "大阪府を拠点に全国対応する明石行政書士事務所。運送業界の実務経験を活かした一般貨物自動車運送事業の経営許可申請をはじめ、建設業許可、宅建業免許、各種法人設立まで郵送・オンラインでも迅速・丁寧にサポートします。";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: `%s | ${siteName}`,
    default: defaultTitle,
  },
  description: defaultDescription,
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: siteUrl,
    siteName,
    locale: "ja_JP",
    type: "website",
    // 公開後に public/ogp.png を配置したらコメントアウトを外してください
    // images: [{ url: "/ogp.png", width: 1200, height: 630, alt: siteName }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: siteName,
  founder: {
    "@type": "Person",
    name: "明石 竜治",
  },
  url: siteUrl,
  telephone: "+81-72-590-6476",
  faxNumber: "+81-72-590-6477",
  email: "akashigyouseishosi@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressRegion: "大阪府",
    addressLocality: "泉大津市",
    streetAddress: "二田町 1-17-16-103",
    addressCountry: "JP",
  },
  areaServed: [
    { "@type": "Country", name: "日本" },
    { "@type": "AdministrativeArea", name: "大阪府" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={geistMono.variable}>
      <body className={`${notoSansJP.className} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}