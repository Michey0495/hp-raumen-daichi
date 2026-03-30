import type { Metadata } from "next";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollAnimator from "../components/ScrollAnimator";

export const metadata: Metadata = {
  title: "メニュー | ラゥメン大地",
  description:
    "ラゥメン大地のメニュー。貝出汁らぁめんを中心に、トッピングやサイドメニューをご紹介。",
};

interface MenuItem {
  name: string;
  desc: string;
  price: string;
  image: string;
}

interface MenuCategory {
  title: string;
  items: MenuItem[];
}

const MENU: MenuCategory[] = [
  {
    title: "らぁめん",
    items: [
      {
        name: "貝出汁らぁめん",
        desc: "看板メニュー。貝の旨味を凝縮した澄んだスープに細麺を合わせた一杯",
        price: "800円〜",
        image:
          "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=600&h=400&fit=crop&q=80",
      },
      {
        name: "味玉貝出汁らぁめん",
        desc: "とろり半熟味玉トッピング。濃厚な黄身と貝出汁の相性が抜群",
        price: "900円〜",
        image:
          "https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=600&h=400&fit=crop&q=80",
      },
      {
        name: "特製貝出汁らぁめん",
        desc: "チャーシュー・味玉・海苔など全部のせ。大地の味を余すことなく堪能",
        price: "950円〜",
        image:
          "https://images.unsplash.com/photo-1614563637806-1d0e645e0940?w=600&h=400&fit=crop&q=80",
      },
      {
        name: "濃厚貝出汁つけめん",
        desc: "濃厚な貝出汁のつけ汁で味わう太麺。〆はスープ割りで最後の一滴まで",
        price: "900円〜",
        image:
          "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop&q=80",
      },
    ],
  },
  {
    title: "トッピング",
    items: [
      {
        name: "味玉",
        desc: "じっくり漬け込んだ半熟味玉",
        price: "100円",
        image:
          "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=600&h=400&fit=crop&q=80",
      },
      {
        name: "チャーシュー増し",
        desc: "柔らかく仕上げた自家製チャーシュー",
        price: "200円",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop&q=80",
      },
      {
        name: "のり増し",
        desc: "磯の香りをプラス",
        price: "100円",
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&h=400&fit=crop&q=80",
      },
    ],
  },
  {
    title: "サイドメニュー",
    items: [
      {
        name: "ミニチャーシュー丼",
        desc: "自家製チャーシューをたっぷり盛った小丼",
        price: "300円",
        image:
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop&q=80",
      },
      {
        name: "ライス",
        desc: "秋田県産あきたこまち",
        price: "150円",
        image:
          "https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=600&h=400&fit=crop&q=80",
      },
    ],
  },
];

export default function MenuPage() {
  return (
    <>
      <ScrollAnimator />
      <Header />
      <main className="pt-28 pb-16">
        <div className="max-w-5xl mx-auto px-4">
          {/* Page title */}
          <div className="scroll-reveal text-center mb-20">
            <p
              className="text-xs tracking-[0.4em] mb-3"
              style={{ color: "var(--color-aka)" }}
            >
              MENU
            </p>
            <h1
              className="text-4xl md:text-5xl font-bold tracking-wider"
              style={{ fontFamily: "var(--font-zen-old-mincho)" }}
            >
              メニュー
            </h1>
            <p
              className="mt-4 text-sm"
              style={{ color: "var(--color-kinari)", opacity: 0.5 }}
            >
              ※価格は目安です。仕入れ状況等により変動する場合があります。
            </p>
          </div>

          {/* Categories */}
          {MENU.map((category, ci) => (
            <section key={category.title} className={ci > 0 ? "mt-20" : ""}>
              <div className="scroll-reveal mb-10">
                <h2
                  className="text-2xl md:text-3xl font-bold tracking-wider"
                  style={{ fontFamily: "var(--font-zen-old-mincho)" }}
                >
                  {category.title}
                </h2>
                <div
                  className="w-12 h-px mt-3"
                  style={{ backgroundColor: "var(--color-aka)" }}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {category.items.map((item, i) => (
                  <div
                    key={item.name}
                    className={`scroll-reveal scroll-reveal-delay-${(i % 4) + 1} group flex gap-4 p-4 rounded transition-all duration-200 cursor-pointer`}
                    style={{
                      backgroundColor: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <div className="relative w-28 h-28 flex-shrink-0 rounded overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name + "のイメージ"}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <h3
                          className="text-base font-bold tracking-wider"
                          style={{ fontFamily: "var(--font-zen-old-mincho)" }}
                        >
                          {item.name}
                        </h3>
                        <span
                          className="text-sm flex-shrink-0"
                          style={{ color: "var(--color-asahi)" }}
                        >
                          {item.price}
                        </span>
                      </div>
                      <p
                        className="text-sm leading-relaxed"
                        style={{
                          color: "var(--color-kinari)",
                          opacity: 0.55,
                        }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
