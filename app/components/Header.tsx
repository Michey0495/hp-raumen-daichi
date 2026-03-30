"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: "トップ" },
    { href: "/menu", label: "メニュー" },
    { href: "/info", label: "店舗情報" },
    { href: "/contact", label: "お問い合わせ" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 backdrop-blur-md"
          : "py-5"
      }`}
      style={{
        backgroundColor: scrolled ? "rgba(5,5,5,0.9)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(185,28,28,0.3)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <span
            className="text-xl font-bold transition-colors duration-200"
            style={{
              fontFamily: "var(--font-zen-old-mincho)",
              color: "var(--color-aka-bright)",
            }}
          >
            ラゥメン大地
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link text-sm tracking-wider cursor-pointer transition-colors duration-200"
              style={{ color: "var(--color-kinari)", opacity: 0.85 }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニュー"
        >
          <span
            className={`block w-6 h-px transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-[3.5px]" : ""
            }`}
            style={{ backgroundColor: "var(--color-kinari)" }}
          />
          <span
            className={`block w-6 h-px transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
            style={{ backgroundColor: "var(--color-kinari)" }}
          />
          <span
            className={`block w-6 h-px transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
            }`}
            style={{ backgroundColor: "var(--color-kinari)" }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ backgroundColor: "rgba(5,5,5,0.95)" }}
      >
        <nav className="flex flex-col items-center gap-4 py-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm tracking-wider cursor-pointer transition-colors duration-200"
              style={{ color: "var(--color-kinari)" }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
