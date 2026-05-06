import React from "react";
import Marquee from "react-fast-marquee";
import { Quote } from "lucide-react";

const reviews = [
  {
    text: "Six months in and I hit a 180kg deadlift. The coaching is unreal. The floor energy is even better.",
    name: "Aarav S.",
    role: "Member · 8 months",
  },
  {
    text: "I came in skeptical. I left a competitor. 1H changed how I think about strength — and about discipline.",
    name: "Priya R.",
    role: "Powerlifter",
  },
  {
    text: "No mirrors. No influencers. Just iron, chalk, and people who want the work.",
    name: "Dev K.",
    role: "Hybrid athlete",
  },
  {
    text: "Maya fixed my squat in one session. I've trained for ten years. Wild.",
    name: "Sana V.",
    role: "Member · 2 years",
  },
  {
    text: "This is the first gym that's made me consistent. One hour, every morning. That's it.",
    name: "Rahul T.",
    role: "Member · 1 year",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-[#0a0a0a] py-20 md:py-32 border-y border-white/10"
      data-testid="testimonials-section"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 mb-14">
        <div className="text-[11px] tracking-[0.35em] uppercase text-white/50 mb-4">
          Voices from the floor
        </div>
        <h2 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.9] max-w-4xl">
          They keep <span className="text-[#e50914]">showing up.</span>
        </h2>
      </div>

      <div className="marquee-gradient">
        <Marquee gradient={false} speed={35} pauseOnHover>
          {reviews.map((r, i) => (
            <div
              key={i}
              className="w-[380px] md:w-[460px] mx-4 p-8 md:p-10 bg-[#111111] border border-white/10 flex flex-col gap-6"
            >
              <Quote size={28} className="text-[#e50914]" />
              <p className="text-white/85 text-base md:text-lg leading-relaxed">"{r.text}"</p>
              <div className="mt-auto border-t border-white/10 pt-4">
                <div className="font-display text-xl uppercase text-white tracking-wider">
                  {r.name}
                </div>
                <div className="text-[11px] tracking-[0.25em] uppercase text-white/50 mt-1">
                  {r.role}
                </div>
              </div>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
