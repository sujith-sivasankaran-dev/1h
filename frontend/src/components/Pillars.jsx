import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const pillars = [
  {
    no: "01",
    title: "Strength",
    blurb:
      "Progressive barbell programming. Squat, press, pull. We build raw, durable strength that shows up in every lift you make — in the gym and out.",
    image:
      "https://images.unsplash.com/photo-1740389790146-be99a9a2d7e1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxneW0lMjBjaGFsayUyMGhhbmRzfGVufDB8fHx8MTc3ODA2MTA2Nnww&ixlib=rb-4.1.0&q=85",
  },
  {
    no: "02",
    title: "Conditioning",
    blurb:
      "Engine work that transforms your cardio without killing your joints. Intervals, circuits and sleds — built to raise your ceiling, not burn you out.",
    image:
      "https://images.unsplash.com/photo-1672344048213-76b6e77304bd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwzfHxiYXJiZWxsJTIwY2xvc2UlMjB1cCUyMGRhcmt8ZW58MHx8fHwxNzc4MDYxMDY2fDA&ixlib=rb-4.1.0&q=85",
  },
  {
    no: "03",
    title: "Mobility",
    blurb:
      "Move without pain. Move with control. Structured mobility protocols that keep you training — decade after decade. The strongest body is the one that lasts.",
    image:
      "https://images.pexels.com/photos/13106627/pexels-photo-13106627.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    no: "04",
    title: "Hybrid",
    blurb:
      "Lift heavy. Run far. Our hybrid athletes blur the line between strength and endurance — and walk out of every session stronger than they came in.",
    image:
      "https://images.unsplash.com/photo-1693214674472-dac7fbc2410d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxhdGhsZXRlJTIwdHJhaW5pbmclMjBkYXJrJTIwZ3ltfGVufDB8fHx8MTc3ODA2MTA2Nnww&ixlib=rb-4.1.0&q=85",
  },
];

function PillarRow({ p, idx }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
  const reversed = idx % 2 === 1;

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center py-20 lg:py-28 border-b border-white/10 ${
        reversed ? "lg:[&>*:first-child]:order-2" : ""
      }`}
      data-testid={`pillar-${p.title.toLowerCase()}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="lg:col-span-7 relative overflow-hidden"
      >
        <motion.img
          src={p.image}
          alt={p.title}
          initial={{ scale: 1.15 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-[380px] md:h-[520px] object-cover grayscale hover:grayscale-0 transition-all duration-1000"
        />
        <div className="absolute top-4 left-4 font-display text-[#e50914] text-4xl md:text-5xl">
          {p.no}
        </div>
      </motion.div>

      <div className="lg:col-span-5">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-[11px] tracking-[0.35em] uppercase text-white/50 mb-4"
        >
          Pillar / {p.no}
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-6xl md:text-8xl uppercase text-white leading-none mb-6"
        >
          {p.title}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-white/70 text-base md:text-lg leading-relaxed max-w-md"
        >
          {p.blurb}
        </motion.p>
      </div>
    </div>
  );
}

export default function Pillars() {
  return (
    <section id="pillars" className="bg-[#0a0a0a] py-20 md:py-32" data-testid="pillars-section">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-24">
          <div>
            <div className="text-[11px] tracking-[0.35em] uppercase text-white/50 mb-4">
              What we train
            </div>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.9]">
              Four pillars.
              <br />
              <span className="text-[#e50914]">One standard.</span>
            </h2>
          </div>
          <p className="text-white/60 max-w-sm text-base leading-relaxed">
            Every program at 1H is built on the same fundamentals. No fluff.
            No trends. Only what works — and what lasts.
          </p>
        </div>

        {pillars.map((p, i) => (
          <PillarRow key={p.title} p={p} idx={i} />
        ))}
      </div>
    </section>
  );
}
