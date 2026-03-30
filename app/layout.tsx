import type { Metadata } from "next";
import { Zen_Old_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";

const zenOldMincho = Zen_Old_Mincho({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-zen-old-mincho",
  display: "swap",
});

const zenKaku = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-zen-kaku",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hp-raumen-daichi.vercel.app"),
  title: "ラゥメン大地 | 秋田の朝ラーメン・貝出汁の一杯",
  description:
    "秋田市広面「ラゥメン大地」。朝8時から味わえる貝出汁スープのラーメン。秋田の朝ラー文化を代表する人気店。年中無休。",
  openGraph: {
    title: "ラゥメン大地 | 秋田の朝ラーメン・貝出汁の一杯",
    description:
      "秋田市広面「ラゥメン大地」。朝8時から味わえる貝出汁スープのラーメン。秋田の朝ラー文化を代表する人気店。",
    type: "website",
    locale: "ja_JP",
    images: [
      {
        url: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1200&h=630&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "ラゥメン大地 - 秋田の朝ラーメン",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ラゥメン大地 | 秋田の朝ラーメン・貝出汁の一杯",
    description:
      "秋田市広面「ラゥメン大地」。朝8時から味わえる貝出汁スープのラーメン。秋田の朝ラー文化を代表する人気店。",
    images: [
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1200&h=630&fit=crop&q=80",
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ja"
      className={`${zenOldMincho.variable} ${zenKaku.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "ラゥメン大地",
              description:
                "秋田市広面の貝出汁ラーメン専門店。朝8時から営業する秋田の朝ラー文化を代表する人気店。",
              url: "https://hp-raumen-daichi.vercel.app",
              servesCuisine: "ラーメン",
              priceRange: "~999円",
              address: {
                "@type": "PostalAddress",
                postalCode: "010-0825",
                addressRegion: "秋田県",
                addressLocality: "秋田市",
                streetAddress: "広面板橋添311-311 MQリゾート広面店敷地内",
                addressCountry: "JP",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "08:00",
                  closes: "15:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Saturday", "Sunday"],
                  opens: "00:00",
                  closes: "15:00",
                },
              ],
              sameAs: [
                "https://www.instagram.com/raumen.daichi.official/",
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased" style={{ fontFamily: "var(--font-zen-kaku), sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
