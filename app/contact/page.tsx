import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollAnimator from "../components/ScrollAnimator";

export const metadata: Metadata = {
  title: "お問い合わせ | ラゥメン大地",
  description:
    "ラゥメン大地へのお問い合わせ。所在地・アクセス方法のご案内。",
};

export default function ContactPage() {
  return (
    <>
      <ScrollAnimator />
      <Header />
      <main className="pt-28 pb-16">
        <div className="max-w-3xl mx-auto px-4">
          {/* Page title */}
          <div className="scroll-reveal text-center mb-20">
            <p
              className="text-xs tracking-[0.4em] mb-3"
              style={{ color: "var(--color-aka)" }}
            >
              CONTACT
            </p>
            <h1
              className="text-4xl md:text-5xl font-bold tracking-wider"
              style={{ fontFamily: "var(--font-zen-old-mincho)" }}
            >
              お問い合わせ
            </h1>
          </div>

          {/* Contact info */}
          <div className="scroll-reveal space-y-10">
            {/* Instagram */}
            <div
              className="p-8 rounded text-center"
              style={{
                backgroundColor: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <h2
                className="text-xl font-bold tracking-wider mb-4"
                style={{ fontFamily: "var(--font-zen-old-mincho)" }}
              >
                Instagram
              </h2>
              <p
                className="text-sm mb-6 leading-relaxed"
                style={{ color: "var(--color-kinari)", opacity: 0.6 }}
              >
                最新情報や営業のお知らせはInstagramをご確認ください。
                <br />
                DMでのお問い合わせも受け付けております。
              </p>
              <a
                href="https://www.instagram.com/raumen.daichi.official/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 text-sm tracking-widest rounded cursor-pointer transition-all duration-200 hover:opacity-90"
                style={{
                  backgroundColor: "var(--color-aka)",
                  color: "var(--color-kinari)",
                }}
              >
                Instagramを見る
              </a>
            </div>

            {/* Access */}
            <div
              className="p-8 rounded"
              style={{
                backgroundColor: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <h2
                className="text-xl font-bold tracking-wider mb-6"
                style={{ fontFamily: "var(--font-zen-old-mincho)" }}
              >
                アクセス
              </h2>
              <div className="space-y-4">
                <div>
                  <h3
                    className="text-sm tracking-wider mb-1.5"
                    style={{ color: "var(--color-asahi)" }}
                  >
                    所在地
                  </h3>
                  <p
                    className="text-base leading-relaxed"
                    style={{ color: "var(--color-kinari)", opacity: 0.85 }}
                  >
                    秋田県秋田市広面板橋添311-311
                    <br />
                    MQリゾート広面店敷地内
                  </p>
                </div>
                <div>
                  <h3
                    className="text-sm tracking-wider mb-1.5"
                    style={{ color: "var(--color-asahi)" }}
                  >
                    営業時間
                  </h3>
                  <p
                    className="text-base leading-relaxed"
                    style={{ color: "var(--color-kinari)", opacity: 0.85 }}
                  >
                    平日・祝日: 8:00〜15:00（L.O. 14:45）
                    <br />
                    土日: 0:00〜15:00（L.O. 14:45）
                  </p>
                </div>
                <div>
                  <h3
                    className="text-sm tracking-wider mb-1.5"
                    style={{ color: "var(--color-asahi)" }}
                  >
                    定休日
                  </h3>
                  <p style={{ color: "var(--color-kinari)", opacity: 0.85 }}>
                    年中無休
                  </p>
                </div>
              </div>
              <div className="mt-6">
                <a
                  href="https://www.google.com/maps/search/ラゥメン大地+秋田市広面板橋添"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-2.5 text-sm tracking-widest border rounded cursor-pointer transition-all duration-200 hover:bg-white/5"
                  style={{
                    borderColor: "var(--color-aka)",
                    color: "var(--color-kinari)",
                  }}
                >
                  Google Maps で開く
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
