import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollAnimator from "../components/ScrollAnimator";

export const metadata: Metadata = {
  title: "店舗情報 | ラゥメン大地",
  description:
    "ラゥメン大地の店舗情報。住所、営業時間、アクセス方法をご案内。秋田市広面板橋添。",
};

const INFO_ITEMS = [
  { label: "店名", value: "ラゥメン大地" },
  {
    label: "所在地",
    value:
      "〒010-0825 秋田県秋田市広面板橋添311-311\nMQリゾート広面店敷地内",
  },
  {
    label: "営業時間",
    value: "平日・祝日: 8:00〜15:00（L.O. 14:45）\n土日: 0:00〜15:00（L.O. 14:45）",
  },
  { label: "定休日", value: "年中無休" },
  { label: "ジャンル", value: "ラーメン（貝出汁）" },
  { label: "価格帯", value: "〜999円" },
  { label: "駐車場", value: "あり（MQリゾート広面店敷地内）" },
];

export default function InfoPage() {
  return (
    <>
      <ScrollAnimator />
      <Header />
      <main className="pt-28 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* Page title */}
          <div className="scroll-reveal text-center mb-20">
            <p
              className="text-xs tracking-[0.4em] mb-3"
              style={{ color: "var(--color-aka)" }}
            >
              SHOP INFO
            </p>
            <h1
              className="text-4xl md:text-5xl font-bold tracking-wider"
              style={{ fontFamily: "var(--font-zen-old-mincho)" }}
            >
              店舗情報
            </h1>
          </div>

          {/* Info table */}
          <div className="scroll-reveal mb-16">
            <div
              className="rounded overflow-hidden"
              style={{
                backgroundColor: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {INFO_ITEMS.map((item, i) => (
                <div
                  key={item.label}
                  className="flex flex-col md:flex-row md:items-start"
                  style={{
                    borderBottom:
                      i < INFO_ITEMS.length - 1
                        ? "1px solid rgba(255,255,255,0.05)"
                        : "none",
                  }}
                >
                  <div
                    className="px-6 py-4 md:w-40 flex-shrink-0 text-sm tracking-wider"
                    style={{ color: "var(--color-asahi)" }}
                  >
                    {item.label}
                  </div>
                  <div
                    className="px-6 pb-4 md:py-4 text-base leading-relaxed whitespace-pre-line"
                    style={{ color: "var(--color-kinari)", opacity: 0.85 }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SNS */}
          <div className="scroll-reveal mb-16">
            <h2
              className="text-xl font-bold tracking-wider mb-6"
              style={{ fontFamily: "var(--font-zen-old-mincho)" }}
            >
              SNS
            </h2>
            <a
              href="https://www.instagram.com/raumen.daichi.official/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 rounded cursor-pointer transition-all duration-200 hover:bg-white/5"
              style={{
                backgroundColor: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "var(--color-kinari)",
              }}
            >
              <span className="text-sm tracking-wider">Instagram</span>
              <span style={{ opacity: 0.5 }}>→</span>
            </a>
          </div>

          {/* Map */}
          <div className="scroll-reveal">
            <h2
              className="text-xl font-bold tracking-wider mb-6"
              style={{ fontFamily: "var(--font-zen-old-mincho)" }}
            >
              地図
            </h2>
            <div className="relative aspect-[16/9] rounded overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3100!2d140.1370!3d39.7200!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z44Op44Kl44Oh44Oz5aSn5Zyw!5e0!3m2!1sja!2sjp!4v1"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="ラゥメン大地の地図"
                style={{
                  filter: "invert(0.9) hue-rotate(180deg) saturate(0.3)",
                }}
              />
            </div>
            <div className="mt-4">
              <a
                href="https://www.google.com/maps/search/ラゥメン大地+秋田市広面板橋添"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm cursor-pointer transition-opacity duration-200 hover:opacity-100"
                style={{ color: "var(--color-aka-bright)", opacity: 0.8 }}
              >
                Google Maps で大きく表示 →
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
