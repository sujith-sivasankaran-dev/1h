import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Base",
    price: "49",
    per: "/mo",
    pitch: "Open floor. Full kit. Show up and train.",
    perks: ["24/7 floor access", "All strength equipment", "Locker + showers", "Member app"],
    highlight: false,
  },
  {
    name: "Pro",
    price: "129",
    per: "/mo",
    pitch: "Coached programming + small group sessions. Our most chosen plan.",
    perks: [
      "Everything in Base",
      "2× coached sessions / week",
      "Personalized programming",
      "Recovery zone access",
      "Nutrition check-ins",
    ],
    highlight: true,
  },
  {
    name: "One-on-One",
    price: "249",
    per: "/mo",
    pitch: "Your coach. Your program. Your results.",
    perks: [
      "Everything in Pro",
      "4× 1:1 coaching / week",
      "Full performance assessment",
      "Custom recovery protocols",
    ],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-[#0a0a0a] py-20 md:py-32" data-testid="pricing-section">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-[11px] tracking-[0.35em] uppercase text-white/50 mb-4">
            Membership
          </div>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.9]">
            Pick your <span className="text-[#e50914]">weight.</span>
          </h2>
          <p className="text-white/60 mt-6 text-base md:text-lg">
            No joining fee. Cancel anytime. Train with people who take this seriously.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`relative p-8 md:p-10 flex flex-col border ${
                t.highlight
                  ? "border-[#e50914] bg-[#140608]"
                  : "border-white/10 bg-[#101010]"
              }`}
              data-testid={`pricing-tier-${t.name.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {t.highlight && (
                <div className="absolute -top-3 left-8 bg-[#e50914] text-white text-[10px] tracking-[0.3em] uppercase font-bold px-3 py-1">
                  Most Picked
                </div>
              )}
              <div className="text-[11px] tracking-[0.3em] uppercase text-white/60 mb-2">
                {t.name}
              </div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="font-display text-7xl md:text-8xl text-white leading-none">
                  ${t.price}
                </span>
                <span className="text-white/50 text-sm">{t.per}</span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-8 min-h-[44px]">{t.pitch}</p>

              <ul className="space-y-3 mb-10 flex-1">
                {t.perks.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-white/80 text-sm">
                    <Check size={16} className="text-[#e50914] mt-0.5 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#join"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#join")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`w-full text-center text-[12px] tracking-[0.2em] uppercase font-bold py-4 transition-all ${
                  t.highlight
                    ? "bg-[#e50914] text-white hover:bg-[#c91414]"
                    : "border border-white/20 text-white hover:bg-white hover:text-black"
                }`}
                data-testid={`pricing-cta-${t.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                Start {t.name}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
