export default function Access() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4">
        {/* Section title */}
        <div className="scroll-reveal text-center mb-16">
          <p
            className="text-xs tracking-[0.4em] mb-3"
            style={{ color: "var(--color-aka)" }}
          >
            ACCESS
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold tracking-wider"
            style={{ fontFamily: "var(--font-zen-old-mincho)" }}
          >
            アクセス
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          {/* Info */}
          <div className="scroll-reveal scroll-reveal-delay-1 space-y-6">
            <div>
              <h3
                className="text-sm tracking-wider mb-2"
                style={{ color: "var(--color-asahi)" }}
              >
                所在地
              </h3>
              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--color-kinari)", opacity: 0.85 }}
              >
                〒010-0825
                <br />
                秋田県秋田市広面板橋添311-311
                <br />
                MQリゾート広面店敷地内
              </p>
            </div>

            <div>
              <h3
                className="text-sm tracking-wider mb-2"
                style={{ color: "var(--color-asahi)" }}
              >
                営業時間
              </h3>
              <div
                className="text-base leading-relaxed space-y-1"
                style={{ color: "var(--color-kinari)", opacity: 0.85 }}
              >
                <p>平日・祝日: 8:00〜15:00（L.O. 14:45）</p>
                <p>土日: 0:00〜15:00（L.O. 14:45）</p>
              </div>
            </div>

            <div>
              <h3
                className="text-sm tracking-wider mb-2"
                style={{ color: "var(--color-asahi)" }}
              >
                定休日
              </h3>
              <p style={{ color: "var(--color-kinari)", opacity: 0.85 }}>
                年中無休
              </p>
            </div>

            <div className="pt-4">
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

          {/* Map */}
          <div className="scroll-reveal scroll-reveal-delay-2 relative aspect-square md:aspect-[4/3] rounded overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3100!2d140.1370!3d39.7200!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z44Op44Kl44Oh44Oz5aSn5Zyw!5e0!3m2!1sja!2sjp!4v1"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="ラゥメン大地の地図"
              style={{ filter: "invert(0.9) hue-rotate(180deg) saturate(0.3)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
