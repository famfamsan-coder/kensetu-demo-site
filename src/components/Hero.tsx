"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

/* ── Animation variants ── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.18, delayChildren: 0.5 },
  },
};

const fadeUpVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.0, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

/* ── Scroll indicator ── */
function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.2, duration: 1 }}
    >
      <span className="label-text text-white/35">Scroll</span>
      <div className="relative w-px h-14 overflow-hidden">
        <div className="absolute inset-0 bg-white/15" />
        <motion.div
          className="absolute top-0 left-0 right-0 h-6 bg-gradient-to-b from-transparent via-brand-gold to-transparent"
          animate={{ y: ["0%", "160%"] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut", repeatDelay: 0.2 }}
        />
      </div>
    </motion.div>
  );
}

/* ── Year badge ── */
function YearBadge() {
  return (
    <motion.div
      className="absolute bottom-8 right-5 sm:right-6 lg:right-14 xl:right-20 flex items-end gap-2"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.8 }}
    >
      <span className="text-brand-gold/30 label-text">Est.</span>
      <span
        className="display-heading text-brand-gold/25"
        style={{ fontSize: "clamp(1.8rem, 5vw, 4.5rem)" }}
      >
        1982
      </span>
    </motion.div>
  );
}

/* ── Main ── */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0.48, 0.78]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const slidesCount = 3;
  useEffect(() => {
    const id = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % slidesCount);
    }, 5000);
    return () => clearInterval(id);
  }, [slidesCount]);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden"
      style={{ height: "100svh", minHeight: "600px" }}
    >
      {/* ── Background image ── */}
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY, scale: 1.08 }}
      >
        <Image
          src="/images/optimized/hero/sekougo.webp"
          alt="施工後の現場"
          fill
          priority
          quality={88}
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Grid texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
        {/* Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.55) 100%)",
          }}
        />
        {/* Bottom-left warm tint */}
        <div
          className="absolute bottom-0 left-0 w-1/2 h-1/2 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 0% 100%, rgba(10,20,35,0.5) 0%, transparent 60%)",
          }}
        />
      </motion.div>

      {/* ── Initial fade-in overlay (lifts on load) ── */}
      <motion.div
        className="absolute inset-0 bg-black pointer-events-none"
        initial={{ opacity: 0.75 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.6, ease: "easeOut", delay: 0.1 }}
      />
      {/* ── Scroll-driven overlay ── */}
      <motion.div
        className="absolute inset-0 bg-black pointer-events-none"
        style={{ opacity: overlayOpacity }}
      />

      {/* ── Left vertical accent line ── */}
      <motion.div
        className="absolute left-4 sm:left-6 lg:left-14 xl:left-20 top-1/2 -translate-y-1/2
                   flex flex-col items-center gap-4 z-10 hidden sm:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <div className="w-px h-16 bg-brand-gold/50" />
        <span className="label-text text-brand-gold/60 [writing-mode:vertical-rl] tracking-[0.3em]">
          {["01", "02", "03"][currentIndex]}
        </span>
        <div className="w-px h-16 bg-white/15" />
      </motion.div>

      {/* ── Main content ──
          pt-14/pt-16/pt-20 offsets the fixed header so text starts below it.
          lg: no padding-top needed (flex center is well below header at large sizes).
      ── */}
      <motion.div
        className="relative z-10 h-full flex flex-col justify-center
                   pt-14 sm:pt-16 lg:pt-20"
        style={{ y: contentY }}
      >
        {/*
          px: mobile px-6(24px), sm px-10(40px), lg/xl restored to original px-24/px-32
          pb: keep room for scroll indicator
        */}
        <div className="max-w-[1440px] mx-auto w-full
                        px-6 sm:px-10 lg:px-24 xl:px-32
                        pb-16 sm:pb-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-[90vw] sm:max-w-none lg:max-w-3xl xl:max-w-4xl"
          >
            {/* Label */}
            <motion.div variants={fadeUpVariant} className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className="divider-line" />
              <span className="section-label">
                Civil Engineering &amp; Construction
              </span>
            </motion.div>

            {/* Main headline
                clamp: floor 2.4rem(38px) covers 375-468px mobile where 8vw < 38px
                Above 468px the 8vw scale takes over → same as original on PC
                Max 8.5rem unchanged
            */}
            <motion.h1
              variants={fadeUpVariant}
              className="display-heading text-white mb-5 sm:mb-6"
              style={{ fontSize: "clamp(2.4rem, 8vw, 8.5rem)", lineHeight: 0.95 }}
            >
              Shaping
              <br />
              <em className="not-italic text-brand-gold">Ground</em>
              <br />
              for Tomorrow.
            </motion.h1>

            {/* Japanese sub-copy */}
            <motion.p
              variants={fadeUpVariant}
              className="text-white/60 text-xs sm:text-sm lg:text-base
                         leading-[2] font-light tracking-wide
                         max-w-[260px] sm:max-w-sm lg:max-w-md
                         mb-8 sm:mb-12"
            >
              大地に根ざした確かな技術で、
              <br />
              地域の礎を、未来の暮らしを、丁寧に築き上げる。
            </motion.p>

            {/* CTAs — mobile: compact size / sm+: original size */}
            <motion.div
              variants={fadeUpVariant}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <Link href="#works"
                className="btn-primary group [padding:0.75rem_1.25rem] sm:[padding:1rem_2rem]
                           [font-size:0.6rem] sm:[font-size:0.75rem]">
                施工実績を見る
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </Link>
              <Link href="#about"
                className="btn-ghost group [padding:0.75rem_1.25rem] sm:[padding:1rem_2rem]
                           [font-size:0.6rem] sm:[font-size:0.75rem]">
                会社について
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* ── Top-right info badge (desktop only) ── */}
      <motion.div
        className="absolute top-1/3 right-6 lg:right-14 xl:right-20 z-10 hidden lg:flex flex-col items-end gap-2"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <span className="label-text text-white/25">Headquarters</span>
        <span className="text-white/40 text-xs tracking-wider font-light">
          岐阜県 / Gifu, Japan
        </span>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <ScrollIndicator />

      {/* ── Year badge ── */}
      <YearBadge />

      {/* ── Bottom gradient ── */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-brand-dark-2 via-brand-dark-2/60 to-transparent pointer-events-none z-10" />
    </section>
  );
}
