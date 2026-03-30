import Image from "next/image";
import Link from "next/link";

const FEATURED = [
  {
    name: "貝出汁らぁめん",
    desc: "看板メニュー。貝の旨味を凝縮した澄んだスープに、のど越しの良い細麺",
    price: "〜999円",
    image:
      "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=600&h=400&fit=crop&q=80",
  },
  {
    name: "味玉貝出汁らぁめん",
    desc: "とろり半熟味玉をトッピング。濃厚な黄身と貝出汁の相性が抜群",
    price: "〜999円",
    image:
      "https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=600&h=400&fit=crop&q=80",
  },
  {
    name: "特製貝出汁らぁめん",
    desc: "チャーシュー・味玉・海苔など全部のせ。大地の味を余すことなく堪能",
    price: "〜999円",
    image:
      "https://images.unsplash.com/photo-1614563637806-1d0e645e0940?w=600&h=400&fit=crop&q=80",
  },
];

export default function MenuPreview() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4">
        {/* Section title */}
        <div className="scroll-reveal text-center mb-16">
          <p
            className="text-xs tracking-[0.4em] mb-3"
            style={{ color: "var(--color-aka)" }}
          >
            MENU
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold tracking-wider"
            style={{ fontFamily: "var(--font-zen-old-mincho)" }}
          >
            おすすめ
          </h2>
        </div>

        {/* Menu cards */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {FEATURED.map((item, i) => (
            <div
              key={item.name}
              className={`scroll-reveal scroll-reveal-delay-${i + 1} group cursor-pointer`}
            >
              <div className="relative aspect-[3/2] rounded overflow-hidden mb-4">
                <Image
                  src={item.image}
                  alt={item.name + "のイメージ"}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-60 opacity-40"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(5,5,5,0.8) 0%, transparent 50%)",
                  }}
                />
                <div className="absolute bottom-3 right-3">
                  <span
                    className="text-xs px-2 py-1 rounded"
                    style={{
                      backgroundColor: "rgba(185,28,28,0.8)",
                      color: "var(--color-kinari)",
                    }}
                  >
                    {item.price}
                  </span>
                </div>
              </div>
              <h3
                className="text-lg font-bold mb-2 tracking-wider"
                style={{ fontFamily: "var(--font-zen-old-mincho)" }}
              >
                {item.name}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--color-kinari)", opacity: 0.65 }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA to full menu */}
        <div className="scroll-reveal text-center mt-12">
          <Link
            href="/menu"
            className="inline-block px-8 py-3 text-sm tracking-widest border rounded cursor-pointer transition-all duration-200 hover:bg-white/5"
            style={{
              borderColor: "var(--color-aka)",
              color: "var(--color-kinari)",
            }}
          >
            メニューをすべて見る
          </Link>
        </div>

        {/* Divider */}
        <div className="section-line scroll-reveal mt-24 max-w-xs mx-auto" />
      </div>
    </section>
  );
}
