import { motion } from 'motion/react';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative w-full hero-gold-surface overflow-hidden pt-24 md:pt-28 lg:pt-[116px]"
    >
      <div className="relative max-w-[1680px] mx-auto flex flex-col items-center justify-end">
        <h1 className="sr-only">
          The Route — Talent Management, Film Production, Events, Music Videos and Brand Collaborations
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full"
        >
          {/* Subtle top gold gradient feather so the artwork merges seamlessly beneath the nav bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-14 md:h-20 bg-gradient-to-b from-[#d38d20] via-[#d38d20]/40 to-transparent z-10"
          />
          <img
            src="/assets/route/hero-ensemble.png"
            alt="Illustrated monochrome ensemble of The Route's represented cinema actors, actresses, and directors against a golden star emblem"
            referrerPolicy="no-referrer"
            decoding="async"
            fetchPriority="high"
            className="w-full h-auto block object-cover object-bottom select-none"
          />
        </motion.div>
      </div>
    </section>
  );
}
