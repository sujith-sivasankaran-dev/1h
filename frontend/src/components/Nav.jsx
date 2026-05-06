import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Programs", href: "#programs" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "About", href: "#about" },
];

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > lastY && y > 120);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnchor = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.45, ease: [0.77, 0, 0.175, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 ${
        scrolled ? "backdrop-blur-xl bg-black/60 border-b border-white/10" : "bg-transparent"
      } transition-colors duration-500`}
      data-testid="main-nav"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-[72px] flex items-center justify-between">
        <a
          href="#top"
          onClick={(e) => handleAnchor(e, "#top")}
          className="flex items-center gap-2 group"
          data-testid="nav-logo"
        >
          <span className="font-display text-3xl tracking-wider text-white">1H</span>
          <span className="text-[10px] tracking-[0.4em] text-white/60 uppercase mt-1">Fitness</span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={(e) => handleAnchor(e, l.href)}
              className="text-[13px] tracking-[0.15em] uppercase text-white/80 hover:text-white link-underline"
              data-testid={`nav-${l.label.toLowerCase()}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#join"
          onClick={(e) => handleAnchor(e, "#join")}
          className="hidden md:inline-flex items-center gap-2 bg-[#e50914] hover:bg-[#c91414] text-white text-[12px] tracking-[0.2em] uppercase font-bold px-5 py-3 transition-colors"
          data-testid="nav-join-cta"
        >
          Join Now
        </a>

        <button
          aria-label="Toggle menu"
          className="md:hidden text-white p-2"
          onClick={() => setOpen((o) => !o)}
          data-testid="nav-mobile-toggle"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/90 backdrop-blur-xl border-t border-white/10"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={(e) => handleAnchor(e, l.href)}
                  className="text-lg tracking-[0.1em] uppercase text-white/90"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#join"
                onClick={(e) => handleAnchor(e, "#join")}
                className="mt-2 inline-flex justify-center bg-[#e50914] text-white text-[12px] tracking-[0.2em] uppercase font-bold px-5 py-4"
              >
                Join Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
