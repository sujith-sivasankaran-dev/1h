import React from "react";
import { motion } from "framer-motion";
import {
  Dumbbell,
  Target,
  MoveVertical,
  HeartPulse,
  Cog,
  Activity,
  Users,
  Clock,
} from "lucide-react";
import Reveal from "./Reveal";

const features = [
  {
    Icon: Cog,
    title: "Modern Equipment",
    copy: "Train with the latest, most advanced fitness machines to maximize your potential.",
  },
  {
    Icon: Activity,
    title: "Health Monitoring",
    copy: "Track your progress with our state-of-the-art health monitoring systems.",
  },
  {
    Icon: Users,
    title: "Group Classes",
    copy: "Join our yoga, Zumba, and other group classes led by professional instructors.",
  },
  {
    Icon: Clock,
    title: "Flexible Hours",
    copy: "Convenient timings and workout sessions tailored to your schedule.",
  },
  {
    Icon: Dumbbell,
    title: "Weightlifting",
    copy: "Boost strength and endurance with focused weightlifting programs.",
  },
  {
    Icon: Target,
    title: "Specific Muscles",
    copy: "Target and build specific muscle groups with customized plans.",
  },
  {
    Icon: MoveVertical,
    title: "Flex Your Muscles",
    copy: "Learn proper techniques to flex and sculpt your muscles effectively.",
  },
  {
    Icon: HeartPulse,
    title: "Cardio Exercises",
    copy: "Stay fit and energized with a variety of cardio workouts.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-[#0a0a0a] py-24 md:py-36 border-t border-white/10"
      data-testid="features-section"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
          <div>
            <Reveal className="text-[11px] tracking-[0.35em] uppercase text-white/50 mb-4">
              What makes us different
            </Reveal>
            <Reveal
              as="h2"
              mode="words"
              stagger={0.05}
              className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.9]"
            >
              Our features.
            </Reveal>
          </div>
          <Reveal
            as="p"
            className="text-white/60 max-w-md text-base leading-relaxed"
          >
            Discover what makes The One H Fitness Studio your perfect fitness partner —
            from strength training to cardio, we cover every rep.
          </Reveal>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-white/10 border border-white/10"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="group relative bg-[#0a0a0a] p-8 md:p-10 overflow-hidden transition-colors duration-500 hover:bg-[#111]"
              data-testid={`feature-${f.title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#e50914] group-hover:w-full transition-all duration-700 ease-out" />
              <f.Icon size={28} className="text-[#e50914] mb-6" />
              <h3 className="font-display text-2xl md:text-3xl uppercase text-white leading-tight mb-3">
                {f.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">{f.copy}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
