"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

/* ── Types ── */
interface Stat {
  value: string;
  unit: string;
  label: string;
  labelEn: string;
}

/* ── Data ── */
const stats: Stat[] = [
  { value: "42", unit: "年", label: "創業", labelEn: "Years of Experience" },
  { value: "1,800+", unit: "", label: "施工実績", labelEn: "Projects Completed" },
  { value: "94", unit: "%", label: "顧客継続率", labelEn: "Client Retention" },
  { value: "320", unit: "名", label: "在籍技術者", labelEn: "Certified Engineers" },
];

/* ── Stat Card ── */
function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.1 }}
      className="group border-l border-white/8 pl-6 lg:pl-8 py-2"
    >
      <div className="flex items-end gap-1 mb-2">
        <span
          className="display-heading text-white leading-none"
          style={{ fontSize: "clamp(2.2rem, 3.5vw, 3.5rem)" }}
        >
          {stat.value}
        </span>
        {stat.unit && (
          <span className="text-brand-gold text-lg font-light mb-1.5">
            {stat.unit}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-white/80 text-sm tracking-wide">{stat.label}</span>
        <span className="label-text text-white/25 text-[0.58rem]">{stat.labelEn}</span>
      </div>
      <div className="mt-3 w-0 h-px bg-brand-gold transition-all duration-500 group-hover:w-8" />
    </motion.div>
  );
}

/* ── Philosophy Quote ── */
function PhilosophyQuote({ inView }: { inView: boolean }) {
  return (
    <motion.blockquote
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
      className="relative pl-8 border-l-2 border-brand-gold/50 max-w-lg"
    >
      <p className="text-white/75 text-lg lg:text-xl leading-[1.9] font-light tracking-wide">
        「地に足の着いた技術と、人を思う誠実さ。
        <br />
        その二つが、社会を支える構造物をつくる。」
      </p>
      <footer className="mt-5 flex items-center gap-3">
        <div className="w-6 h-px bg-brand-gold/50" />
        <cite className="not-italic label-text text-brand-gold/60 text-[0.58rem]">
          代表取締役 / Representative Director
        </cite>
      </footer>
    </motion.blockquote>
  );
}

/* ── Main ── */
export default function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-60px" });

  const panelRef = useRef<HTMLDivElement>(null);
  const panelInView = useInView(panelRef, { once: true, margin: "-60px" });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-brand-dark-2 overflow-hidden"
    >
      {/* ── Top accent line ── */}
      <div className="hr-gold" />

      {/* ── Background decoration ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 90% 50%, rgba(200,169,110,0.04) 0%, transparent 60%)",
        }}
      />

      {/* ── Content ── */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20 py-24 lg:py-36">

        {/* — Section Header — */}
        <div ref={headRef} className="mb-20 lg:mb-28">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={headInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="divider-line" />
            <span className="section-label">About Us</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
            className="display-heading text-white"
            style={{ fontSize: "clamp(2.2rem, 5vw, 5rem)" }}
          >
            Foundations Built
            <br />
            <span className="text-brand-gold">on Trust.</span>
          </motion.h2>
        </div>

        {/* — Two-column layout — */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 xl:gap-36 items-start">

          {/* Left: Stats grid */}
          <div className="grid grid-cols-2 gap-x-10 gap-y-12 lg:gap-x-12 lg:gap-y-16">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} />
            ))}

            {/* Company interior image below stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="col-span-2 relative overflow-hidden"
              style={{ aspectRatio: "16/9" }}
            >
              {/*
               * Company interior image: kaisyanai.webp (会社内)
               * Shows office/company atmosphere
               */}
              <Image
                src="/images/optimized/hero/kaisyanai.webp"
                alt="会社内の様子"
                fill
                className="object-cover object-center transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Subtle dark overlay */}
              <div className="absolute inset-0 bg-black/20" />
              {/* Bottom label */}
              <div className="absolute bottom-4 left-5 flex items-center gap-2">
                <div className="w-4 h-px bg-brand-gold/60" />
                <span className="label-text text-white/50 text-[0.55rem]">
                  OFFICE &amp; FACILITIES
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right: Text content */}
          <div className="flex flex-col gap-12">
            <PhilosophyQuote inView={inView} />

            {/*
             * Worker close-up image: sagyousyatemoto.webp (作業者手元)
             * Shows precision and craftsmanship
             */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="relative overflow-hidden"
              style={{ aspectRatio: "3/2" }}
            >
              <Image
                src="/images/optimized/about/sagyousyatemoto.webp"
                alt="現場作業者の手元"
                fill
                className="object-cover object-center transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Dark overlay for depth */}
              <div className="absolute inset-0 bg-black/15" />
              {/* Gold frame accent — bottom-left */}
              <div className="absolute bottom-0 left-0 w-10 h-10 border-b border-l border-brand-gold/50 pointer-events-none" />
              {/* Label */}
              <div className="absolute top-4 right-5 flex items-center gap-2">
                <span className="label-text text-white/40 text-[0.55rem]">
                  CRAFTSMANSHIP
                </span>
                <div className="w-4 h-px bg-brand-gold/50" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col gap-4"
            >
              <p className="text-white/45 text-sm leading-[2.1] font-light max-w-md">
                昭和57年の創業以来、岐阜・東海エリアを中心に道路・橋梁・河川・上下水道など
                多岐にわたる社会インフラ整備に携わってきました。
                一現場ずつ丁寧に、地域の皆様の安全と快適な暮らしを支えることが私たちの使命です。
              </p>
              <p className="text-white/40 text-sm leading-[2.1] font-light max-w-md">
                最新の測量・施工技術と、長年培った現場力を融合させながら、
                変わりゆく社会の課題に真摯に向き合い続けます。
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.7 }}
            >
              <Link
                href="#about-detail"
                className="group inline-flex items-center gap-3 text-brand-gold text-sm font-medium tracking-[0.12em] uppercase border-b border-brand-gold/40 pb-2 transition-all duration-300 hover:border-brand-gold hover:gap-5"
              >
                More about us
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path
                    d="M2 7h10M8 3l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Wide panoramic image panel ── */}
      <div ref={panelRef} className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20 pb-24 lg:pb-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={panelInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.15 }}
          className="relative overflow-hidden"
          style={{ aspectRatio: "21/9" }}
        >
          {/*
           * Wide panoramic site image: gennbasagyousya.webp (現場作業者)
           * Shows workers on site — human, authentic, impressive at wide ratio
           */}
          <Image
            src="/images/optimized/common/gennbasagyousya.webp"
            alt="現場で作業する作業者"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1440px) 100vw, 1440px"
          />

          {/* Left/right edge gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark-2/70 via-transparent to-brand-dark-2/70 pointer-events-none" />
          {/* Bottom gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-brand-dark-2/85 to-transparent pointer-events-none" />
          {/* Top gradient */}
          <div className="absolute top-0 left-0 right-0 h-1/4 bg-gradient-to-b from-brand-dark-2/50 to-transparent pointer-events-none" />

          {/* Dark overlay for depth */}
          <div className="absolute inset-0 bg-black/25 pointer-events-none" />

          {/* Corner label */}
          <div className="absolute bottom-6 right-8 flex items-center gap-3">
            <div className="w-6 h-px bg-brand-gold/50" />
            <span className="label-text text-white/35">
              ON SITE / 現場の様子
            </span>
          </div>

          {/* Top-left label */}
          <div className="absolute top-6 left-8 flex items-center gap-3">
            <span className="label-text text-white/25">
              FIELD OPERATIONS
            </span>
            <div className="w-6 h-px bg-brand-gold/30" />
          </div>
        </motion.div>
      </div>

      {/* ── Bottom rule ── */}
      <div className="hr-gold" />
    </section>
  );
}
