import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import Reveal from "./Reveal";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=2400&q=85";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 1, 0]);
  const dimOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.85]);

  const scrollToNext = () =>
    document.querySelector("#programs")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="top"
      ref={ref}
      className="relative w-full h-screen overflow-hidden bg-black"
      data-testid="hero-section"
    >
      <motion.img
        src={HERO_IMAGE}
        alt="Athlete training in a dimly lit strength gym"
        style={{ y: imgY, scale: imgScale }}
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full object-cover"
        data-testid="hero-image"
      />

      <motion.div
        style={{ opacity: dimOpacity }}
        className="absolute inset-0 bg-black pointer-events-none"
      />

      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.85)_100%)]" />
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
          The One H Fitness Studio
        </span>
      </motion.div>

      {/* Location chip */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.75 }}
        className="absolute top-24 md:top-28 right-6 md:right-10 hidden md:flex items-center gap-2 text-white/80"
      >
        <MapPin size={14} className="text-[#e50914]" />
        <span className="text-[11px] tracking-[0.3em] uppercase">Kilpauk · Chennai</span>
      </motion.div>

      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center"
      >
        <Reveal
          as="h1"
          mode="words"
          stagger={0.08}
          className="font-display text-white leading-[0.82] uppercase pointer-events-none"
        >
          <span
            className="block"
            style={{ fontSize: "clamp(64px, 14vw, 220px)" }}
            data-testid="hero-title"
          >
            Forge Iron
          </span>
        </Reveal>
        <Reveal
          as="div"
          mode="words"
          stagger={0.08}
          delay={0.3}
          className="font-display text-[#e50914] leading-[0.82] uppercase pointer-events-none"
        >
          <span
            className="block"
            style={{ fontSize: "clamp(64px, 14vw, 220px)" }}
          >
            Will.
          </span>
        </Reveal>

        <Reveal
          as="p"
          delay={0.6}
          className="mt-8 max-w-xl text-white/70 text-base md:text-lg"
        >
          A performance gym in Kilpauk, Chennai — built for people who show up,
          even when it's hard. One hour. Zero excuses.
        </Reveal>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.0 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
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
      </motion.div>

      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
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
