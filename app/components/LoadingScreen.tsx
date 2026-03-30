"use client";

import { useState, useEffect } from "react";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeOut(true), 2200);
    const hide = setTimeout(() => setVisible(false), 3000);
    return () => {
      clearTimeout(timer);
      clearTimeout(hide);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-700 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Noren (暖簾) opening effect */}
      <div
        className="noren-left absolute inset-y-0 left-0 w-1/2"
        style={{ backgroundColor: "var(--color-aka-dark)" }}
      >
        <div className="absolute inset-0 flex items-center justify-end pr-4">
          <div
            className="text-2xl font-bold tracking-widest writing-vertical"
            style={{
              fontFamily: "var(--font-zen-old-mincho)",
              color: "var(--color-kinari)",
              writingMode: "vertical-rl",
              opacity: 0.8,
            }}
          >
            ラゥメン
          </div>
        </div>
      </div>
      <div
        className="noren-right absolute inset-y-0 right-0 w-1/2"
        style={{ backgroundColor: "var(--color-aka-dark)" }}
      >
        <div className="absolute inset-0 flex items-center justify-start pl-4">
          <div
            className="text-2xl font-bold tracking-widest"
            style={{
              fontFamily: "var(--font-zen-old-mincho)",
              color: "var(--color-kinari)",
              writingMode: "vertical-rl",
              opacity: 0.8,
            }}
          >
            大地
          </div>
        </div>
      </div>

      {/* Center mark */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        <div
          className="text-4xl font-bold"
          style={{
            fontFamily: "var(--font-zen-old-mincho)",
            color: "var(--color-asahi)",
            animation: "pulse-glow 1.5s ease-in-out infinite",
          }}
        >
          大地
        </div>
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1.5 h-6 rounded-full"
              style={{
                backgroundColor: "var(--color-kinari)",
                opacity: 0.4,
                animation: `loading-steam 1.5s ease-in-out ${i * 0.3}s infinite`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
