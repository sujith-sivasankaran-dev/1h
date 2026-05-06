import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Reveal from "./Reveal";

export default function SummerOffer() {
  return (
    <section
      id="summer"
      className="relative bg-[#0a0a0a] overflow-hidden py-24 md:py-36"
      data-testid="summer-offer-section"
    >
      {/* Animated red diagonal stripes */}
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ x: "-100%" }}
            whileInView={{ x: "100%" }}
            viewport={{ once: true }}
            transition={{
              duration: 2.8,
              delay: i * 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute h-px bg-[#e50914]"
            style={{
              top: `${(i + 1) * 11}%`,
              left: 0,
              right: 0,
              transform: "skewY(-4deg)",
            }}
          />
        ))}
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="relative border border-white/10 bg-gradient-to-br from-[#1a0405] via-[#0f0f0f] to-[#0f0f0f] p-10 md:p-20 overflow-hidden">
          {/* Big red outlined "SUMMER" behind */}
          <div
            aria-hidden
            className="absolute -top-10 -right-10 font-display text-[#e50914]/10 text-[20vw] leading-none pointer-events-none select-none"
          >
            SUMMER
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row gap-10 lg:gap-16 items-start lg:items-center">
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="inline-flex items-center gap-2 bg-[#e50914]/15 border border-[#e50914]/40 text-[#e50914] text-[10px] tracking-[0.35em] uppercase font-bold px-4 py-2 mb-8"
              >
                <Sparkles size={12} /> Special Offer
              </motion.div>

              <Reveal
                as="h2"
                mode="words"
                stagger={0.05}
                className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.9]"
              >
                A big offer for
              </Reveal>
              <Reveal
                as="h2"
                mode="words"
                stagger={0.05}
                delay={0.15}
                className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-[#e50914] leading-[0.9]"
              >
                this summer.
              </Reveal>

              <Reveal
                as="p"
                delay={0.3}
                className="mt-8 text-white/70 text-base md:text-lg leading-relaxed max-w-xl"
              >
                Enjoy great fitness options, personalized training, and more at
                unbeatable prices. Join us today to kickstart your fitness journey —
                offer runs all summer long.
              </Reveal>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="flex-shrink-0 flex flex-col gap-6 items-start lg:items-end"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-display text-8xl md:text-9xl text-white leading-none">
                  30
                </span>
                <span className="font-display text-5xl md:text-6xl text-[#e50914] leading-none">
                  % OFF
                </span>
              </div>
              <div className="text-[11px] tracking-[0.35em] uppercase text-white/50">
                First 3 months · New members only
              </div>
              <a
                href="#join"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#join")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-3 bg-[#e50914] hover:bg-[#c91414] text-white text-[12px] tracking-[0.3em] uppercase font-bold px-8 py-5 transition-colors"
                data-testid="summer-offer-cta"
              >
                Claim This Offer
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
