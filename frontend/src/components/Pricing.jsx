import React from "react";
import { motion } from "framer-motion";
import { Check, Crown } from "lucide-react";

const tiers = [
  {
    name: "Monthly",
    duration: "1 month",
    mrp: null,
    price: 1500,
    save: null,
    pitch: "Flexible access. Train on your terms, month by month.",
    perks: [
      "Full floor + equipment access",
      "Locker + showers",
      "Member check-ins",
    ],
    highlight: false,
  },
  {
    name: "Quarterly",
    duration: "3 months",
    mrp: 4500,
    price: 3000,
    save: 1500,
    pitch: "Three solid months to build momentum and see real results.",
    perks: [
      "Everything in Monthly",
      "Priority floor access",
      "Progress tracking",
      "Save ₹1,500",
    ],
    highlight: false,
  },
  {
    name: "Half-Yearly",
    duration: "6 months",
    mrp: 9000,
    price: 6000,
    save: 3000,
    pitch: "Six months. The window where habits harden into a lifestyle.",
    perks: [
      "Everything in Quarterly",
      "Body composition checks",
      "Free reassessment every 8 weeks",
      "Save ₹3,000",
    ],
    highlight: true,
  },
  {
    name: "Annual",
    duration: "12 months",
    mrp: 18000,
    price: 10000,
    save: 8000,
    pitch: "Our best value. One year of training, community, and accountability.",
    perks: [
      "Everything in Half-Yearly",
      "Guest pass ×4 per year",
      "Priority personal-training slots",
      "Members-only events",
      "Save ₹8,000",
    ],
    highlight: false,
    bestValue: true,
  },
];

function formatINR(v) {
  return "₹" + v.toLocaleString("en-IN");
}

export default function Pricing() {
  return (
    <section id="pricing" className="bg-[#0a0a0a] py-24 md:py-36" data-testid="pricing-section">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20">
          <div className="text-[11px] tracking-[0.35em] uppercase text-white/50 mb-4">
            Membership packages
          </div>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.9]">
            Pick your <span className="text-[#e50914]">commitment.</span>
          </h2>
          <p className="text-white/60 mt-6 text-base md:text-lg">
            Straight-up packages. No hidden joining fees. The longer you commit, the more you save.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {tiers.map((t, i) => {
            const isHighlight = t.highlight;
            const isBest = t.bestValue;
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`relative p-8 md:p-9 flex flex-col border ${
                  isBest
                    ? "border-[#e50914] bg-gradient-to-b from-[#1a0608] to-[#0f0f0f]"
                    : isHighlight
                    ? "border-white/30 bg-[#111111]"
                    : "border-white/10 bg-[#101010]"
                }`}
                data-testid={`pricing-tier-${t.name.toLowerCase().replace(/[\s-]/g, "-")}`}
              >
                {isBest && (
                  <div className="absolute -top-3 left-8 flex items-center gap-1.5 bg-[#e50914] text-white text-[10px] tracking-[0.3em] uppercase font-bold px-3 py-1">
                    <Crown size={11} /> Best Value
                  </div>
                )}
                {isHighlight && !isBest && (
                  <div className="absolute -top-3 left-8 bg-white text-black text-[10px] tracking-[0.3em] uppercase font-bold px-3 py-1">
                    Most Picked
                  </div>
                )}

                <div className="flex items-baseline justify-between mb-6">
                  <div className="text-[11px] tracking-[0.3em] uppercase text-white/70">
                    {t.name}
                  </div>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-white/40">
                    {t.duration}
                  </div>
                </div>

                <div className="mb-3">
                  {t.mrp && (
                    <div className="text-white/40 text-sm line-through mb-1">
                      {formatINR(t.mrp)}
                    </div>
                  )}
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-6xl md:text-7xl text-white leading-none">
                      {formatINR(t.price)}
                    </span>
                  </div>
                </div>

                {t.save ? (
                  <div className="inline-flex items-center self-start text-[10px] tracking-[0.25em] uppercase bg-[#e50914]/15 border border-[#e50914]/40 text-[#e50914] font-bold px-2 py-1 mb-5">
                    Save {formatINR(t.save)}
                  </div>
                ) : (
                  <div className="h-[29px] mb-5" aria-hidden />
                )}

                <p className="text-white/65 text-sm leading-relaxed mb-6 min-h-[48px]">
                  {t.pitch}
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-white/85 text-sm">
                      <Check size={14} className="text-[#e50914] mt-1 shrink-0" />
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
                  className={`w-full text-center text-[11px] tracking-[0.25em] uppercase font-bold py-4 transition-all ${
                    isBest
                      ? "bg-[#e50914] text-white hover:bg-[#c91414]"
                      : "border border-white/20 text-white hover:bg-white hover:text-black"
                  }`}
                  data-testid={`pricing-cta-${t.name.toLowerCase().replace(/[\s-]/g, "-")}`}
                >
                  Choose {t.name}
                </a>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 text-center text-white/40 text-xs tracking-wider">
          All prices in Indian Rupees (INR). GST inclusive. Taxes applicable per state law.
        </div>
      </div>
    </section>
  );
}
