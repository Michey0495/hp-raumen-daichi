import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1920&h=1080&fit=crop&q=80"
          alt="ラーメンのイメージ"
          fill
          className="object-cover"
          priority
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,5,5,0.5) 0%, rgba(5,5,5,0.3) 40%, rgba(5,5,5,0.7) 80%, rgba(5,5,5,1) 100%)",
          }}
        />
      </div>

      {/* Steam effect */}
      <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 flex gap-8 pointer-events-none">
        {[
          { delay: "0s", dur: "steam-float", w: 40 },
          { delay: "0.5s", dur: "steam-float-2", w: 50 },
          { delay: "1s", dur: "steam-float-3", w: 35 },
        ].map((s, i) => (
          <div
            key={i}
            className="rounded-full"
            style={{
              width: s.w,
              height: s.w * 0.6,
              background:
                "radial-gradient(ellipse, rgba(255,248,231,0.25), transparent 70%)",
              animation: `${s.dur} 3.5s ease-out ${s.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div
        className="relative z-10 text-center px-4"
        style={{ animation: "hero-fade-in 1s ease-out 2.8s both" }}
      >
        <p
          className="text-sm md:text-base tracking-[0.3em] mb-4"
          style={{ color: "var(--color-asahi)", opacity: 0.9 }}
        >
          秋田の朝は、一杯のラーメンから
        </p>
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-wider"
          style={{
            fontFamily: "var(--font-zen-old-mincho)",
            color: "var(--color-kinari)",
            textShadow: "0 0 40px rgba(185,28,28,0.3)",
          }}
        >
          ラゥメン大地
        </h1>
        <div
          className="w-20 h-px mx-auto mb-6"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--color-aka), transparent)",
          }}
        />
        <p
          className="text-base md:text-lg tracking-wider max-w-md mx-auto leading-relaxed"
          style={{ color: "var(--color-kinari)", opacity: 0.8 }}
        >
          貝出汁の深い旨味が朝を満たす
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ animation: "scroll-bounce 2s ease-in-out infinite" }}
      >
        <span
          className="text-xs tracking-widest"
          style={{ color: "var(--color-kinari)", opacity: 0.5 }}
        >
          SCROLL
        </span>
        <div
          className="w-px h-8"
          style={{ backgroundColor: "var(--color-kinari)", opacity: 0.3 }}
        />
      </div>
    </section>
  );
}
