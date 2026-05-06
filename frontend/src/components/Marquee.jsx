import React from "react";
import Marquee from "react-fast-marquee";

const items = [
  "Strength",
  "Conditioning",
  "Hypertrophy",
  "Mobility",
  "Powerlifting",
  "Olympic",
  "Hybrid",
  "Discipline",
];

export default function TopMarquee() {
  return (
    <section
      className="bg-[#0a0a0a] border-y border-white/10 py-6 overflow-hidden marquee-gradient"
      data-testid="marquee-band"
    >
      <Marquee gradient={false} speed={45} autoFill>
        {items.map((txt, i) => (
          <span
            key={`${txt}-${i}`}
            className="font-display text-5xl md:text-7xl text-white/90 uppercase tracking-wider mx-10 flex items-center gap-10"
          >
            {txt}
            <span className="w-3 h-3 bg-[#e50914] rounded-full inline-block" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
