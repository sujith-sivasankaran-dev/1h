import React from "react";
import Marquee from "react-fast-marquee";
import { Quote, Star } from "lucide-react";

const reviews = [
  {
    text: "I've had a good experience at this gym. The equipment is modern, well-maintained, and suitable for both beginners and advanced fitness enthusiasts. The trainers are knowledgeable, supportive, and always ready to guide you with proper form and personalized workout tips. The space helps us stay focused and positive.",
    name: "Ranjeetha",
    role: "5★ · 2 months ago",
    initial: "R",
    accent: "#e91e63",
  },
  {
    text: "I've had an excellent experience training under Gowtham. He's extremely knowledgeable, disciplined, and genuinely cares about his clients' progress. Every workout is well-planned, challenging, and tailored to individual goals — fat loss, muscle gain, or overall fitness. Highly recommended!",
    name: "Gaming Guru",
    role: "5★ · 4 months ago",
    initial: "G",
    accent: "#9c27b0",
  },
  {
    text: "One of the best gyms I've trained at! Clean, motivating, and well-equipped for all types of workouts. The trainers, Vignesh and Ajith, are extremely knowledgeable, patient, and genuinely care about helping members improve. Thanks to their guidance, I've seen real progress in strength and confidence.",
    name: "Kamal SV",
    role: "5★ · 5 months ago",
    initial: "K",
    accent: "#2e7d32",
  },
  {
    text: "Latest fitness gear, comfortable climate, supportive trainers, spotless hygiene and a peaceful atmosphere — never overcrowded. Convenient location too. One H Fitness Studio is the perfect place to take your fitness journey to the next level.",
    name: "Raveesh K.S",
    role: "5★ · Local Guide · 31 reviews",
    initial: "R",
    accent: "#3949ab",
  },
  {
    text: "The gym is amazing — the atmosphere and ambiance is great. Mr. Gowtham, the fitness trainer, is very professional, knowledgeable and very attentive to guests and members. A definite recommendation to all.",
    name: "Gowtham Achu",
    role: "5★ · 2 months ago",
    initial: "G",
    accent: "#1565c0",
  },
];

function StarRow() {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={12} className="fill-[#f5b400] text-[#f5b400]" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-[#0a0a0a] py-20 md:py-32 border-y border-white/10"
      data-testid="testimonials-section"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <div className="text-[11px] tracking-[0.35em] uppercase text-white/50 mb-4">
            Voices from the floor
          </div>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.9] max-w-4xl">
            They keep <span className="text-[#e50914]">showing up.</span>
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <StarRow />
          <span className="text-white/70 text-sm">
            5.0 · Verified Google reviews
          </span>
        </div>
      </div>

      <div className="marquee-gradient">
        <Marquee gradient={false} speed={32} pauseOnHover>
          {reviews.map((r, i) => (
            <div
              key={i}
              className="w-[380px] md:w-[460px] mx-4 p-7 md:p-9 bg-[#111111] border border-white/10 flex flex-col gap-5"
              data-testid={`review-${i}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center font-display text-xl text-white"
                    style={{ background: r.accent }}
                  >
                    {r.initial}
                  </div>
                  <div>
                    <div className="font-display text-lg uppercase text-white tracking-wider leading-none mb-1">
                      {r.name}
                    </div>
                    <div className="text-[10px] tracking-[0.2em] uppercase text-white/55">
                      {r.role}
                    </div>
                  </div>
                </div>
                <Quote size={22} className="text-[#e50914]/70" />
              </div>

              <div className="flex items-center gap-2">
                <StarRow />
              </div>

              <p className="text-white/85 text-[14px] md:text-[15px] leading-relaxed flex-1">
                "{r.text}"
              </p>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
