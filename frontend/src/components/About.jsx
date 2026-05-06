import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, ShieldCheck, Users, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const ABOUT_IMG =
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=85";

const stats = [
  { v: "03", l: "Years in health & fitness" },
  { v: "1.2k+", l: "Active members" },
  { v: "24/7", l: "Member floor access" },
];

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "10%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.0]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [0, 35]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative bg-[#0a0a0a] py-24 md:py-36 overflow-hidden"
      data-testid="about-section"
    >
      {/* Decorative giant "ABOUT" outlined text */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-6 -left-6 md:-top-12 md:left-0 font-display text-white/[0.04] uppercase leading-none select-none"
        style={{ fontSize: "clamp(120px, 18vw, 320px)" }}
      >
        About
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex items-center gap-4 mb-8 md:mb-12">
          <span className="text-[#e50914] font-display text-2xl leading-none">/ 08</span>
          <span className="text-[11px] tracking-[0.35em] uppercase text-white/60">
            About the studio
          </span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: image with floating stat cards */}
          <div className="lg:col-span-7 relative">
            <div className="relative overflow-hidden bg-[#111] aspect-[4/3] lg:aspect-[16/11]">
              <motion.img
                src={ABOUT_IMG}
                alt="Inside The One H Fitness Studio"
                style={{ y: imgY, scale: imgScale }}
                className="w-full h-full object-cover grayscale-[20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-transparent" />

              {/* Corner label */}
              <div className="absolute top-5 left-5 flex items-center gap-2 bg-black/55 backdrop-blur-md border border-white/10 px-3 py-2">
                <MapPin size={12} className="text-[#e50914]" />
                <span className="text-[10px] tracking-[0.3em] uppercase text-white">
                  Kilpauk · Chennai
                </span>
              </div>

              {/* Rotating red seal */}
              <motion.div
                style={{ rotate: badgeRotate }}
                className="hidden md:flex absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-[#e50914] items-center justify-center"
                aria-hidden
              >
                <div className="font-display text-white leading-[0.85] text-center uppercase">
                  <div className="text-4xl">EST.</div>
                  <div className="text-5xl">2022</div>
                </div>
              </motion.div>

              {/* Animated progress bar */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="absolute bottom-0 left-0 w-full h-1 bg-[#e50914]"
              />
            </div>

            {/* Stat row UNDER the image */}
            <div className="grid grid-cols-3 mt-10 divide-x divide-white/10 border-y border-white/10">
              {stats.map((s, i) => (
                <motion.div
                  key={s.l}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="px-4 py-6 md:py-8"
                >
                  <div className="font-display text-4xl md:text-6xl text-white leading-none mb-2">
                    {s.v}
                  </div>
                  <div className="text-[10px] md:text-[11px] tracking-[0.25em] uppercase text-white/55 leading-snug">
                    {s.l}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: copy */}
          <div className="lg:col-span-5 flex flex-col gap-8 lg:pt-6">
            <Reveal
              as="h2"
              mode="words"
              stagger={0.05}
              className="font-display text-4xl md:text-6xl lg:text-7xl uppercase text-white leading-[0.9]"
            >
              Built in Chennai.
            </Reveal>
            <Reveal
              as="h2"
              mode="words"
              stagger={0.05}
              delay={0.15}
              className="font-display text-4xl md:text-6xl lg:text-7xl uppercase text-[#e50914] leading-[0.9]"
            >
              Built to last.
            </Reveal>

            <Reveal as="p" className="text-white/80 text-base md:text-lg leading-relaxed">
              The One H Fitness Studio helps individuals and families lead an active, healthy
              life — with the equipment, coaching, and programs to back it up. Beginner or
              seasoned athlete, we meet you where you are and push you forward.
            </Reveal>

            <Reveal
              as="p"
              delay={0.05}
              className="text-white/55 text-sm md:text-base leading-relaxed"
            >
              Three years strong in Kilpauk — a reliable fitness center for the city's most
              serious lifters, and anyone ready to become one.
            </Reveal>

            <ul className="flex flex-col gap-3 mt-2">
              {[
                { Icon: ShieldCheck, t: "Reliable · 3 years serving Chennai" },
                { Icon: Users, t: "Programs for beginners & seasoned athletes" },
                { Icon: MapPin, t: "Easily accessible — Kilpauk, Chennai" },
              ].map((b, i) => (
                <motion.li
                  key={b.t}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="flex items-center gap-3 text-white/85 text-sm md:text-base"
                >
                  <span className="w-9 h-9 border border-white/15 flex items-center justify-center text-[#e50914] shrink-0">
                    <b.Icon size={14} />
                  </span>
                  {b.t}
                </motion.li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-4">
              <a
                href="#join"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#join")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2 bg-[#e50914] hover:bg-[#c91414] text-white text-[12px] tracking-[0.3em] uppercase font-bold px-6 py-4 transition-colors"
                data-testid="about-cta"
              >
                Walk in for a trial
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href="#pricing"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white text-white text-[12px] tracking-[0.3em] uppercase font-bold px-6 py-4 transition-colors"
              >
                See Packages
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
