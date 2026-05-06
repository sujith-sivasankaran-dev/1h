import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, ShieldCheck, Users } from "lucide-react";
import Reveal from "./Reveal";

const badges = [
  { Icon: ShieldCheck, label: "3 years in health & fitness" },
  { Icon: MapPin, label: "Reliable fitness center — Kilpauk, Chennai" },
  { Icon: Users, label: "Beginner to seasoned athlete" },
];

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const parallax = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1.0]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative bg-[#0a0a0a] py-24 md:py-36 overflow-hidden"
      data-testid="about-section"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
          <Reveal className="text-[11px] tracking-[0.35em] uppercase text-[#e50914] mb-4">
            About us
          </Reveal>
          <Reveal
            as="h2"
            mode="words"
            stagger={0.05}
            className="font-display text-5xl md:text-7xl uppercase text-white leading-[0.9] mb-6"
          >
            The One H
          </Reveal>
          <Reveal
            as="h2"
            mode="words"
            stagger={0.05}
            delay={0.15}
            className="font-display text-5xl md:text-7xl uppercase text-white leading-[0.9] mb-10"
          >
            Fitness Studio.
          </Reveal>

          <ul className="flex flex-col gap-4 mb-10">
            {badges.map((b, i) => (
              <motion.li
                key={b.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="flex items-center gap-3 text-white/85 text-sm md:text-base"
              >
                <span className="w-10 h-10 border border-white/10 flex items-center justify-center text-[#e50914] shrink-0">
                  <b.Icon size={16} />
                </span>
                {b.label}
              </motion.li>
            ))}
          </ul>

          <a
            href="#join"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#join")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 border-b border-[#e50914] text-[#e50914] text-[12px] tracking-[0.3em] uppercase font-bold pb-1 hover:text-white hover:border-white transition-colors"
            data-testid="about-cta"
          >
            Walk in for a trial
          </a>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-16">
          <div className="relative overflow-hidden aspect-[4/3]">
            <motion.img
              src="https://images.unsplash.com/photo-1570829460005-c840387bb1ca?auto=format&fit=crop&w=1400&q=85"
              alt="Inside 1H Fitness"
              style={{ y: parallax, scale }}
              className="w-full h-full object-cover grayscale-[20%]"
            />
          </div>

          <Reveal
            as="p"
            className="text-white/80 text-lg md:text-2xl leading-relaxed max-w-2xl"
          >
            The One H Fitness Studio is dedicated to helping individuals and families lead an
            active and healthy lifestyle. Whether you're a beginner or an experienced fitness
            enthusiast, we have the equipment, trainers, and programs to suit your needs.
          </Reveal>

          <Reveal
            as="p"
            delay={0.1}
            className="text-white/65 text-base md:text-lg leading-relaxed max-w-2xl"
          >
            Looking for a reliable sports and fitness center in Kilpauk, Chennai? Look no further.
            Whether you're just starting out or chasing a new PR, we have everything you need to
            achieve your health and fitness goals — with coaching that actually pays attention.
          </Reveal>

          <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-10">
            {[
              { v: "3+", l: "Years running" },
              { v: "1200+", l: "Active members" },
              { v: "24/7", l: "Member access" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
              >
                <div className="font-display text-5xl md:text-6xl text-white leading-none mb-2">
                  {s.v}
                </div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-white/50">
                  {s.l}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
