"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    number: "01",
    titleEn: "Road & Bridge",
    title: "道路・橋梁工事",
    desc: "幹線道路から生活道路、橋梁の新設・補修まで。地域交通インフラを安全に守ります。",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 20h20M4 14h20M8 9l6-6 6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "02",
    titleEn: "River & Dam",
    title: "河川・治水工事",
    desc: "護岸工事・堰堤整備・排水路改修を通じ、水害から地域を守る堅固な防護を構築します。",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 18c2-4 4-4 6 0s4 4 6 0 4-4 6 0M4 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    titleEn: "Water & Sewer",
    title: "上下水道工事",
    desc: "上水道の敷設から下水道管渠工事まで、生活に欠かせないライフラインを維持・整備します。",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="9" stroke="currentColor" strokeWidth="1.2" />
        <path d="M14 8v12M8 14h12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "04",
    titleEn: "Survey & Design",
    title: "測量・設計",
    desc: "最新の測量技術と豊富な設計ノウハウで、精度の高い計画・設計を提供します。",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M6 22L14 6l8 16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 16h10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function ServicesTeaser() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="relative bg-brand-dark overflow-hidden">
      {/* BG texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 79px,
            rgba(255,255,255,0.015) 79px,
            rgba(255,255,255,0.015) 80px
          )`,
        }}
      />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20 py-24 lg:py-36">

        {/* Header */}
        <div className="mb-16 lg:mb-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="divider-line" />
              <span className="section-label">Our Services</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
              className="display-heading text-white"
              style={{ fontSize: "clamp(2rem, 4.5vw, 4.5rem)" }}
            >
              What We Build.
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <Link
              href="#services-detail"
              className="group inline-flex items-center gap-3 text-brand-gold text-xs font-medium tracking-[0.15em] uppercase border-b border-brand-gold/40 pb-1.5 transition-all duration-300 hover:border-brand-gold hover:gap-5"
            >
              All services
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {services.map((svc, i) => (
            <motion.div
              key={svc.number}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.15 + i * 0.1,
              }}
              className="group relative bg-brand-dark px-8 py-10 lg:py-12 flex flex-col gap-6 cursor-pointer
                         transition-colors duration-300 hover:bg-brand-dark-3"
            >
              {/* Number */}
              <span className="label-text text-white/15 text-[0.58rem]">{svc.number}</span>

              {/* Icon */}
              <div className="text-brand-gold/50 transition-colors duration-300 group-hover:text-brand-gold">
                {svc.icon}
              </div>

              {/* Titles */}
              <div>
                <p className="label-text text-brand-gold/50 text-[0.58rem] mb-2">
                  {svc.titleEn}
                </p>
                <h3 className="text-white text-base font-medium tracking-wide">
                  {svc.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-white/35 text-xs leading-[2] font-light flex-1">
                {svc.desc}
              </p>

              {/* Arrow */}
              <div className="flex items-center gap-2 text-brand-gold/30 transition-all duration-300 group-hover:text-brand-gold group-hover:gap-3">
                <span className="label-text text-[0.55rem]">Detail</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0">
                  <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 h-px w-0 bg-brand-gold transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Machinery image banner ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.6 }}
        className="relative overflow-hidden"
        style={{ height: "clamp(220px, 28vw, 420px)" }}
      >
        {/*
         * Heavy machinery image: gennbazyuuki.webp (現場重機)
         * Wide banner showcasing equipment and scale
         */}
        <Image
          src="/images/optimized/service/gennbazyuuki.webp"
          alt="現場の重機"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/70 pointer-events-none" />
        <div className="absolute inset-0 bg-black/35 pointer-events-none" />

        {/* Center text overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10">
          <div className="w-10 h-px bg-brand-gold/50" />
          <p className="display-heading text-white/80 text-center"
            style={{ fontSize: "clamp(1.2rem, 3vw, 2.8rem)" }}
          >
            Powered by Technology,
            <br />
            <span className="text-brand-gold/90">Driven by People.</span>
          </p>
          <div className="w-10 h-px bg-brand-gold/50" />
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-brand-dark to-transparent pointer-events-none z-10" />
      </motion.div>
    </section>
  );
}
