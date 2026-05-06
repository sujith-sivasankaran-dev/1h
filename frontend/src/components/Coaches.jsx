import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const coaches = [
  {
    name: "Maya Voss",
    role: "Head Strength Coach",
    quote: "I don't care how much you lift on day one. I care how you show up every day after.",
    img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Darius Kade",
    role: "Conditioning",
    quote: "Your cardio isn't bad. Your patience is.",
    img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Lena Ortiz",
    role: "Mobility & Recovery",
    quote: "Strong without supple is a clock ticking. We train both.",
    img: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=900&q=80",
  },
];

function MagneticCard({ c, idx }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({ x: (e.clientX - cx) * 0.05, y: (e.clientY - cy) * 0.05 });
  };
  const onLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group relative overflow-hidden bg-[#141414] border border-white/10 cursor-pointer"
      data-testid={`coach-card-${idx}`}
    >
      <motion.div
        animate={{ x: offset.x, y: offset.y }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
        className="relative h-[500px] md:h-[620px] overflow-hidden"
      >
        <motion.img
          src={c.img}
          alt={c.name}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1200ms] ease-out scale-110 group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
        <div className="absolute top-4 right-4 w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white/70 group-hover:border-[#e50914] group-hover:text-[#e50914] transition-colors">
          <ArrowUpRight size={16} />
        </div>
        <div className="absolute bottom-0 inset-x-0 p-6 md:p-8">
          <div className="text-[11px] tracking-[0.3em] uppercase text-[#e50914] mb-2">{c.role}</div>
          <div className="font-display text-3xl md:text-4xl uppercase text-white leading-none mb-4">
            {c.name}
          </div>
          <p className="text-white/70 text-sm md:text-base max-w-xs leading-relaxed">
            "{c.quote}"
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Coaches() {
  return (
    <section id="coaches" className="bg-[#0a0a0a] py-20 md:py-32" data-testid="coaches-section">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <div>
            <div className="text-[11px] tracking-[0.35em] uppercase text-white/50 mb-4">
              Our trainers
            </div>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.9]">
              Led by
              <br />
              <span className="text-[#e50914]">lifers.</span>
            </h2>
          </div>
          <p className="text-white/60 max-w-sm text-base leading-relaxed">
            Our team of highly qualified trainers is dedicated to helping you achieve your
            fitness goals. Whether you're a beginner or an experienced athlete, we guide,
            motivate, and support you every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coaches.map((c, i) => (
            <MagneticCard key={c.name} c={c} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
