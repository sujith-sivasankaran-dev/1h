import React from "react";
import { motion } from "framer-motion";
import { Clock, Dumbbell, UserCheck } from "lucide-react";
import Reveal from "./Reveal";

const blocks = [
  {
    Icon: Clock,
    label: "Opening Hours",
    items: [
      "Monday — Saturday · 5:30 PM – 11:00 PM",
      "Sunday · 7:00 AM – 2:00 PM",
    ],
  },
  {
    Icon: Dumbbell,
    label: "Fitness Options",
    items: ["Functional Training", "Cardio", "Gym", "Crossfit"],
  },
  {
    Icon: UserCheck,
    label: "Services",
    items: [
      "Get Your Own Trainer",
      "Weight Gain Program",
      "Weight Loss Program",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#0a0a0a] py-24 md:py-32 border-t border-white/10"
      data-testid="services-section"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <Reveal className="text-[11px] tracking-[0.35em] uppercase text-white/50 mb-4">
              Hours · Options · Services
            </Reveal>
            <Reveal
              as="h2"
              mode="words"
              stagger={0.05}
              className="font-display text-5xl md:text-7xl uppercase text-white leading-[0.9]"
            >
              Everything you need.
            </Reveal>
          </div>
          <Reveal
            as="p"
            className="text-white/60 max-w-sm text-base leading-relaxed"
          >
            Open almost every hour you'd want to train. Built for every kind of goal.
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-white/10 border border-white/10">
          {blocks.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#0a0a0a] p-8 md:p-10 min-h-[280px] flex flex-col gap-6"
              data-testid={`service-block-${b.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div className="flex items-center justify-between">
                <b.Icon size={22} className="text-[#e50914]" />
                <span className="font-display text-5xl md:text-6xl text-white/10">
                  0{i + 1}
                </span>
              </div>
              <div className="font-display text-3xl md:text-4xl uppercase text-white leading-tight">
                {b.label}
              </div>
              <ul className="flex flex-col gap-2">
                {b.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-center gap-3 text-white/80 text-sm leading-relaxed"
                  >
                    <span className="w-6 h-px bg-[#e50914] shrink-0" />
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
