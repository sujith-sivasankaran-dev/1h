import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=2400&q=85";

export default function Hero() {
  const scrollToNext = () => {
    document.querySelector("#pillars")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="relative w-full h-screen overflow-hidden bg-black"
      data-testid="hero-section"
    >
      {/* Image */}
      <motion.img
        src={HERO_IMAGE}
        alt="Athlete lifting heavy in a dimly lit strength gym"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full object-cover"
        data-testid="hero-image"
      />

      {/* Dark overlay for legibility */}
      <div className="absolute inset-0 bg-black/55 pointer-events-none" />

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.85)_100%)]" />

      {/* Bottom blend into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-[#0a0a0a]" />

      {/* Top badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="absolute top-24 md:top-28 left-6 md:left-10 flex items-center gap-3"
      >
        <span className="w-2 h-2 bg-[#e50914] rounded-full animate-pulse" />
        <span className="text-[11px] tracking-[0.35em] uppercase text-white/80">
          Live Heavy · Train Hard
        </span>
      </motion.div>

      {/* Title */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-white leading-[0.82] uppercase pointer-events-none"
          style={{ fontSize: "clamp(64px, 14vw, 220px)" }}
          data-testid="hero-title"
        >
          Forge <span className="text-[#e50914]">Iron</span>
          <br />
          Will.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85 }}
          className="mt-8 max-w-xl text-white/70 text-base md:text-lg"
        >
          1H FITNESS is a performance gym built for people who show up —
          even when it's hard. One hour. Zero excuses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1 }}
          className="mt-10 flex items-center gap-4"
        >
          <a
            href="#join"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#join")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-[#e50914] hover:bg-[#c91414] text-white text-[12px] tracking-[0.25em] uppercase font-bold px-8 py-5 transition-colors"
            data-testid="hero-primary-cta"
          >
            Book a Free Trial
          </a>
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="border border-white/30 hover:border-white text-white text-[12px] tracking-[0.25em] uppercase font-bold px-8 py-5 transition-colors"
            data-testid="hero-secondary-cta"
          >
            See Membership
          </a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors"
        aria-label="Scroll down"
        data-testid="hero-scroll-hint"
      >
        <span className="text-[10px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  );
}
