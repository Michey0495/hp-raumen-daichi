import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="relative py-16"
      style={{
        borderTop: "1px solid rgba(185,28,28,0.2)",
        backgroundColor: "var(--color-sumi-deep)",
      }}
    >
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-10 md:gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3
              className="text-2xl font-bold mb-3 tracking-wider"
              style={{
                fontFamily: "var(--font-zen-old-mincho)",
                color: "var(--color-aka-bright)",
              }}
            >
              ラゥメン大地
            </h3>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--color-kinari)", opacity: 0.55 }}
            >
              秋田の朝ラー文化を支える
              <br />
              貝出汁ラーメンの一杯
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4
              className="text-xs tracking-[0.3em] mb-4"
              style={{ color: "var(--color-asahi)" }}
            >
              ページ
            </h4>
            <nav className="flex flex-col gap-2.5">
              {[
                { href: "/", label: "トップ" },
                { href: "/menu", label: "メニュー" },
                { href: "/info", label: "店舗情報" },
                { href: "/contact", label: "お問い合わせ" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm cursor-pointer transition-colors duration-200 hover:opacity-100"
                  style={{ color: "var(--color-kinari)", opacity: 0.6 }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Info */}
          <div>
            <h4
              className="text-xs tracking-[0.3em] mb-4"
              style={{ color: "var(--color-asahi)" }}
            >
              店舗情報
            </h4>
            <div
              className="text-sm space-y-2 leading-relaxed"
              style={{ color: "var(--color-kinari)", opacity: 0.6 }}
            >
              <p>秋田県秋田市広面板橋添311-311</p>
              <p>MQリゾート広面店敷地内</p>
              <p>平日・祝日 8:00〜15:00</p>
              <p>土日 0:00〜15:00</p>
              <p>年中無休</p>
              <a
                href="https://www.instagram.com/raumen.daichi.official/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 cursor-pointer transition-opacity duration-200 hover:opacity-100"
                style={{ color: "var(--color-kinari)", opacity: 0.6 }}
              >
                Instagram →
              </a>
            </div>
          </div>
        </div>

        {/* Photo disclaimer */}
        <p
          className="text-xs text-center mb-6"
          style={{ color: "var(--color-kinari)", opacity: 0.3 }}
        >
          ※掲載写真はイメージです。実際の料理・店内とは異なります。
        </p>

        {/* Copyright */}
        <div
          className="text-center text-xs pt-6"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.05)",
            color: "var(--color-kinari)",
            opacity: 0.3,
          }}
        >
          <p>本サイトはEZOAIによるデモ制作です</p>
        </div>
      </div>
    </footer>
  );
}
