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
      <body className="antialiased" style={{ fontFamily: "var(--font-zen-kaku), sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
