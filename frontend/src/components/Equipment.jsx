import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Marquee from "react-fast-marquee";
import Reveal from "./Reveal";

const brands = [
  { name: "Hammer Strength", tag: "Advanced strength training" },
  { name: "Cybex", tag: "Innovative cardio" },
  { name: "Precor", tag: "High-tech cardio" },
  { name: "Hoist", tag: "Durable weight training" },
  { name: "Life Fitness", tag: "Premium all-round" },
  { name: "All American", tag: "World-class serious training" },
];

export default function Equipment() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05]);

  return (
    <section
      id="equipment"
      ref={ref}
      className="relative bg-[#0a0a0a] overflow-hidden"
      data-testid="equipment-section"
    >
      {/* Brand marquee band */}
      <div className="py-6 border-y border-white/10 overflow-hidden marquee-gradient">
        <Marquee gradient={false} speed={30} autoFill>
          {brands.map((b, i) => (
            <span
              key={`${b.name}-${i}`}
              className="font-display text-4xl md:text-6xl text-white/80 uppercase mx-10 flex items-center gap-8"
            >
              {b.name}
              <span className="w-2.5 h-2.5 bg-[#e50914] rounded-full inline-block" />
            </span>
          ))}
        </Marquee>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-24 md:py-36 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <div className="lg:col-span-5">
          <Reveal className="text-[11px] tracking-[0.35em] uppercase text-white/50 mb-4">
            Our equipment
          </Reveal>
          <Reveal
            as="h2"
            mode="words"
            stagger={0.05}
            className="font-display text-5xl md:text-7xl uppercase text-white leading-[0.9] mb-6"
          >
            World-class
          </Reveal>
          <Reveal
            as="h2"
            mode="words"
            stagger={0.05}
            delay={0.15}
            className="font-display text-5xl md:text-7xl uppercase text-[#e50914] leading-[0.9] mb-8"
          >
            iron. Every bar.
          </Reveal>
          <Reveal
            as="p"
            className="text-white/70 text-base md:text-lg leading-relaxed mb-10"
          >
            Industry-leading machines from trusted brands — engineered to give you the best possible
            workout experience across strength, cardio, and flexibility training.
          </Reveal>

          <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {brands.map((b, i) => (
              <motion.li
                key={b.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-between py-4 group cursor-default"
                data-testid={`brand-${b.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <span className="font-display text-2xl md:text-3xl uppercase text-white tracking-wider group-hover:text-[#e50914] transition-colors">
                  {b.name}
                </span>
                <span className="text-[11px] tracking-[0.25em] uppercase text-white/50">
                  {b.tag}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 relative">
          <div className="relative overflow-hidden">
            <motion.img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85"
              alt="Gym equipment floor"
              style={{ y: imgY, scale: imgScale }}
              className="w-full h-[500px] md:h-[680px] object-cover grayscale-[20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/40" />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left" }}
              className="absolute bottom-0 left-0 w-full h-1 bg-[#e50914]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
