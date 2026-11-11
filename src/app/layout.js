import "./globals.css";
import { Zen_Kaku_Gothic_New } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import AgeGate from "@/components/AgeGate";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyMobileCta from "@/components/StickyMobileCta";
import { siteUrl, ogImage } from "@/data/site";

const zenKakuGothicNew = Zen_Kaku_Gothic_New({
  weight: ["700", "900"],
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const title = "アダルトDVD買取 最大50%〜｜査定無料・送料無料の高買屋";
const description =
  "アダルトDVD・ブルーレイを最大50%で高価買取。査定は何本でも無料、段ボールも無料提供。エスワン・ムーディーズ・マドンナなど人気レーベル強化買取中。仙台のアダルトDVD買取専門店「高買屋」。";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "高買屋",
    locale: "ja_JP",
    type: "website",
    images: [{ ...ogImage, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage.url],
  },
  verification: {
    google: "-uv-AAYl32E_BFjanZhpc7x5hZIt7KQZRqWtoUIjP4Q",
  },
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }) {
  return (
    <html lang="ja" className={`h-full antialiased ${zenKakuGothicNew.variable}`}>
      <body className="min-h-full flex flex-col font-sans bg-[#f7f3ee] text-[#26221e]">
        <AgeGate />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyMobileCta />
        <Analytics />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
