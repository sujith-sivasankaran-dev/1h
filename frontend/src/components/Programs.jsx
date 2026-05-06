import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Venus, Mars } from "lucide-react";
import Reveal from "./Reveal";

const programs = [
  {
    key: "girls",
    label: "For Girls",
    Icon: Venus,
    headline: "Tone. Flex. Power.",
    copy:
      "Our fitness program for girls focuses on achieving a toned body, enhancing flexibility, and building overall strength. Tailored workouts and expert guidance help you achieve your fitness goals.",
    bullets: ["Toned body shaping", "Flexibility + mobility", "Strength progression"],
    img:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=85",
  },
  {
    key: "boys",
    label: "For Boys",
    Icon: Mars,
    headline: "Build. Endure. Dominate.",
    copy:
      "Our fitness program for boys emphasizes building muscle strength, improving endurance, and enhancing performance. Workouts designed to help you grow stronger and reach your fitness potential.",
    bullets: ["Muscle + strength", "Endurance engine", "Performance output"],
    img:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=85",
  },
];

function ProgramCard({ p, idx }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1.0]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className="relative group flex flex-col bg-[#0f0f0f] border border-white/10 overflow-hidden"
      data-testid={`program-${p.key}`}
    >
      <div className="relative overflow-hidden aspect-[4/5] md:aspect-[4/3]">
        <motion.img
          src={p.img}
          alt={p.label}
          style={{ scale: imgScale }}
          className="absolute inset-0 w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition-[filter] duration-[1400ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <div className="absolute top-5 left-5 flex items-center gap-3 bg-black/55 backdrop-blur-md border border-white/10 pl-2 pr-4 py-2">
          <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-white shrink-0">
            <p.Icon size={15} />
          </span>
          <span className="text-[11px] tracking-[0.3em] uppercase text-white font-semibold">
            {p.label}
          </span>
        </div>
        <div className="absolute bottom-6 left-6 right-6">
          <div className="text-[10px] tracking-[0.4em] uppercase text-[#e50914] mb-3">
            / 0{idx + 1}
          </div>
          <Reveal
            as="h3"
            className="font-display text-4xl md:text-6xl uppercase text-white leading-[0.92]"
          >
            {p.headline}
          </Reveal>
        </div>
      </div>
      <div className="p-6 md:p-10 flex flex-col gap-5">
        <p className="text-white/70 text-sm md:text-base leading-relaxed">{p.copy}</p>
        <ul className="flex flex-col gap-2">
          {p.bullets.map((b) => (
            <li
              key={b}
              className="flex items-center gap-3 text-white/85 text-[13px] tracking-wide"
            >
              <span className="w-6 h-px bg-[#e50914]" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Programs() {
  return (
    <section id="programs" className="bg-[#0a0a0a] py-24 md:py-36" data-testid="programs-section">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <div>
            <Reveal
              as="div"
              className="text-[11px] tracking-[0.35em] uppercase text-white/50 mb-4"
            >
              Two paths. One floor.
            </Reveal>
            <Reveal
              as="h2"
              mode="words"
              stagger={0.05}
              className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.9]"
            >
              Built for you,
            </Reveal>
            <Reveal
              as="h2"
              mode="words"
              stagger={0.05}
              delay={0.15}
              className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-[#e50914] leading-[0.9]"
            >
              not the algorithm.
            </Reveal>
          </div>
          <Reveal
            as="p"
            className="text-white/60 max-w-sm text-base leading-relaxed md:text-right"
          >
            Two dedicated tracks, shaped by decades of coaching. Same intensity. Same standards.
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
          {programs.map((p, i) => (
            <ProgramCard key={p.key} p={p} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
