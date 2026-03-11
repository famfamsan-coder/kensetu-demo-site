"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navItems = [
  { label: "事業内容", href: "#services", en: "Services" },
  { label: "施工実績", href: "#works", en: "Works" },
  { label: "会社情報", href: "#about", en: "About" },
  { label: "採用情報", href: "#recruit", en: "Recruit" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-brand-dark/92 backdrop-blur-md border-b border-white/8"
            : "bg-transparent"
        }`}
      >
        {/* ─── Inner container ─── */}
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-12 xl:px-16">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">

            {/* ── Logo ──
                Mobile  : SVG mark + "DAICHI" (abbrev, fits comfortably in any width)
                sm+     : SVG mark + "Hinode Construction" + Japanese subtitle
            */}
            <Link
              href="/"
              className="group flex items-center gap-3 lg:gap-4 shrink-0"
            >
              {/* Mark */}
              <div className="w-7 h-7 sm:w-8 sm:h-8 shrink-0">
                <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                  <rect
                    x="1" y="1" width="30" height="30"
                    stroke="#c8a96e" strokeWidth="1"
                    className="transition-colors duration-300 group-hover:stroke-brand-gold-light"
                  />
                  <path
                    d="M16 6 L26 24 H6 Z"
                    fill="#c8a96e"
                    className="transition-colors duration-300 group-hover:fill-brand-gold-light"
                  />
                </svg>
              </div>

              {/* Text block */}
              <div className="flex flex-col leading-none">
                {/* Mobile only */}
                <span
                  className="sm:hidden text-white font-medium uppercase tracking-[0.2em] transition-colors duration-200 group-hover:text-brand-gold"
                  style={{ fontSize: "11px" }}
                >
                  Hinode
                </span>

                {/* sm+: English */}
                <span className="hidden sm:block text-white text-[0.6rem] tracking-[0.25em] uppercase font-medium whitespace-nowrap transition-colors duration-200 group-hover:text-brand-gold">
                  Hinode Construction
                </span>

                {/* sm+: Japanese */}
                <span className="hidden sm:block text-white/45 text-[0.5rem] tracking-[0.12em] mt-[5px] whitespace-nowrap">
                  株式会社 日の出建設
                </span>
              </div>
            </Link>

            {/* ── Desktop Nav ── */}
            <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="nav-link">
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* ── Right: CTA + Hamburger ── */}
            <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 shrink-0">
              {/* Desktop CTA */}
              <Link
                href="#contact"
                className={`hidden lg:inline-flex items-center gap-2 text-[0.6rem] tracking-[0.25em] uppercase font-medium px-5 py-2.5 transition-all duration-300 ${
                  scrolled
                    ? "border border-brand-gold/60 text-brand-gold hover:bg-brand-gold hover:text-brand-dark"
                    : "border border-white/30 text-white/80 hover:border-brand-gold hover:text-brand-gold"
                }`}
              >
                お問い合わせ
              </Link>

              {/* Mobile hamburger — 44px tap area, centered bars */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden flex flex-col justify-center items-center w-11 h-11 shrink-0 -mr-1"
                aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
              >
                <span className={`block h-px bg-white transition-all duration-300 mb-[5px] ${
                  menuOpen ? "w-5 rotate-45 translate-y-[6px]" : "w-5"
                }`} />
                <span className={`block h-px bg-white transition-all duration-300 mb-[5px] ${
                  menuOpen ? "opacity-0 w-0" : "w-3"
                }`} />
                <span className={`block h-px bg-white transition-all duration-300 ${
                  menuOpen ? "w-5 -rotate-45 -translate-y-[6px]" : "w-4"
                }`} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* ── Mobile full-screen menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-brand-dark/97 backdrop-blur-xl flex flex-col justify-center items-start px-8 pt-16"
          >
            <nav className="flex flex-col gap-8 w-full">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline gap-4"
                  >
                    <span className="text-brand-gold/40 label-text w-5">0{i + 1}</span>
                    <span className="text-white text-2xl font-light tracking-wide group-hover:text-brand-gold transition-colors duration-200">
                      {item.label}
                    </span>
                    <span className="text-white/20 text-xs tracking-widest uppercase">
                      {item.en}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-12 pt-8 border-t border-white/10 w-full"
            >
              <Link
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="btn-primary w-full justify-center"
              >
                お問い合わせ
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
