import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function Counter({ to, suffix = "", duration = 1.8 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="font-display text-white">
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 1200, suffix: "+", label: "Active Members" },
  { value: 27, suffix: "", label: "Certified Coaches" },
  { value: 60, suffix: "min", label: "Per Session" },
  { value: 365, suffix: "", label: "Days Open" },
];

export default function Stats() {
  return (
    <section
      className="relative bg-[#0a0a0a] py-20 md:py-28 border-y border-white/10"
      data-testid="stats-section"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3 border-l border-white/10 pl-6"
          >
            <div className="text-6xl md:text-7xl lg:text-8xl leading-none">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-white/50">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
