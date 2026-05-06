import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

/**
 * Reveal — line / char / block reveal helper.
 * mode:
 *   - "block" (default): fade+translate the children as one unit
 *   - "chars" / "words": requires a string child; staggers characters / words
 * If mode is chars/words and children isn't a string, it falls back to block reveal.
 *
 * IMPORTANT: All motion wrappers use <span> (inline-block) so Reveal is valid
 * inside phrasing elements like <p>, <h1>..<h6>, <a>.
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
  ...rest
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-10% 0px -10% 0px" });

  const isStringChild = typeof children === "string";

  if ((mode === "chars" || mode === "words") && isStringChild) {
    const parts = mode === "chars" ? Array.from(children) : children.split(" ");
    return (
      <Tag
        ref={ref}
        className={`inline-block align-baseline ${className}`}
        {...rest}
      >
        <span className="inline-flex flex-wrap">
          {parts.map((p, i) => (
            <span key={i} className="overflow-hidden inline-block leading-[0.95]">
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

  // block reveal — use <span> wrappers so it's valid inside <p>/headings.
  return (
    <Tag ref={ref} className={className} {...rest}>
      <span className="inline-block overflow-hidden align-baseline w-full">
        <motion.span
          className="inline-block w-full"
          initial={{ y: 60, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.span>
      </span>
    </Tag>
  );
}
