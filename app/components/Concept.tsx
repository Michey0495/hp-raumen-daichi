import Image from "next/image";

export default function Concept() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4">
        {/* Section title */}
        <div className="scroll-reveal text-center mb-16">
          <p
            className="text-xs tracking-[0.4em] mb-3"
            style={{ color: "var(--color-aka)" }}
          >
            CONCEPT
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold tracking-wider"
            style={{ fontFamily: "var(--font-zen-old-mincho)" }}
          >
            朝ラーという文化
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <div className="scroll-reveal scroll-reveal-delay-1 relative aspect-[4/3] rounded overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=800&h=600&fit=crop&q=80"
              alt="貝出汁ラーメンのイメージ"
              fill
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(5,5,5,0.4) 0%, transparent 50%)",
              }}
            />
          </div>

          {/* Text */}
          <div className="scroll-reveal scroll-reveal-delay-2 space-y-6">
            <p
              className="text-base md:text-lg leading-[1.9] tracking-wide"
              style={{ color: "var(--color-kinari)", opacity: 0.85 }}
            >
              秋田に根づく「朝ラー」の文化。
              <br />
              朝の澄んだ空気のなかで味わう一杯は、
              一日のはじまりに静かな力をくれます。
            </p>
            <p
              className="text-base md:text-lg leading-[1.9] tracking-wide"
              style={{ color: "var(--color-kinari)", opacity: 0.85 }}
            >
              ラゥメン大地の看板は、
              <span style={{ color: "var(--color-asahi)" }}>
                貝出汁スープ
              </span>
              。
              <br />
              貝の旨味をじっくりと引き出した澄んだスープが、
              身体の芯からあたためます。
            </p>
            <p
              className="text-base md:text-lg leading-[1.9] tracking-wide"
              style={{ color: "var(--color-kinari)", opacity: 0.85 }}
            >
              2025年12月、秋田市広面に移転リニューアルオープン。
              <br />
              新たな地で、変わらぬ味をお届けしています。
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="section-line scroll-reveal mt-24 max-w-xs mx-auto" />
      </div>
    </section>
  );
}
