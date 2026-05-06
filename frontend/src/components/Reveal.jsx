import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

/**
 * Reveal — line / char / block reveal helper.
 * mode: "lines" (default), "chars", "words", "block"
 * delay in seconds
 */
export default function Reveal({
  children,
  as: Tag = "div",
  mode = "block",
  delay = 0,
  duration = 0.9,
  stagger = 0.04,
  className = "",
  once = true,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-10% 0px -10% 0px" });

  if (mode === "chars" || mode === "words") {
    const text = typeof children === "string" ? children : "";
    const parts = mode === "chars" ? Array.from(text) : text.split(" ");
    return (
      <Tag ref={ref} className={`inline-block overflow-hidden align-baseline ${className}`}>
        <span className="inline-flex flex-wrap">
          {parts.map((p, i) => (
            <span key={i} className="overflow-hidden inline-block">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={inView ? { y: "0%" } : {}}
                transition={{
                  duration,
                  delay: delay + i * stagger,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {p === " " ? "\u00A0" : p}
                {mode === "words" && i < parts.length - 1 ? "\u00A0" : ""}
              </motion.span>
            </span>
          ))}
        </span>
      </Tag>
    );
  }

  // block reveal (mask slides up)
  return (
    <Tag ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </Tag>
  );
}
