import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

export default function Hero() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false);

  // Manual scroll progress (works with Lenis because we listen to scroll event on window)
  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, { stiffness: 140, damping: 28, mass: 0.5 });

  // Derived motion values for UI
  const titleY = useTransform(smoothProgress, [0, 1], [0, -140]);
  const titleScale = useTransform(smoothProgress, [0, 0.6, 1], [1, 1.05, 1.2]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.55, 0.85], [1, 1, 0]);
  const overlayOpacity = useTransform(smoothProgress, [0, 0.15, 0.9, 1], [0.3, 0.22, 0.5, 0.75]);
  const subOpacity = useTransform(smoothProgress, [0, 0.08, 0.2], [1, 1, 0]);
  const endLineY = useTransform(smoothProgress, [0.7, 1], [80, 0]);
  const endLineOpacity = useTransform(smoothProgress, [0.7, 0.85, 1], [0, 1, 1]);

  // Scrub video based on smoothed progress
  useEffect(() => {
    const unsub = smoothProgress.on("change", (v) => {
      const video = videoRef.current;
      if (!video || !video.duration || Number.isNaN(video.duration)) return;
      const t = Math.max(0, Math.min(1, v)) * video.duration;
      if (Math.abs(video.currentTime - t) > 0.03) {
        try {
          video.currentTime = t;
        } catch (e) {}
      }
    });
    return () => unsub();
  }, [smoothProgress]);

  // Compute progress from scroll position relative to container
  useEffect(() => {
    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height - vh;
      if (total <= 0) {
        progress.set(0);
        return;
      }
      // When top of container is at top of viewport, progress = 0
      // When bottom reaches bottom of viewport, progress = 1
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / total));
      progress.set(p);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    // rAF loop as safety for smooth scrollers that don't dispatch scroll events reliably
    let raf = 0;
    const tick = () => {
      update();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
    };
  }, [progress]);

  // Video load detection
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onLoaded = () => {
      setReady(true);
      try {
        video.pause();
        video.currentTime = 0;
      } catch (e) {}
    };
    video.addEventListener("loadedmetadata", onLoaded);
    video.addEventListener("loadeddata", onLoaded);
    video.addEventListener("canplay", onLoaded);
    try {
      video.load();
    } catch (e) {}
    return () => {
      video.removeEventListener("loadedmetadata", onLoaded);
      video.removeEventListener("loadeddata", onLoaded);
      video.removeEventListener("canplay", onLoaded);
    };
  }, []);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative w-full"
      style={{ height: "320vh" }}
      data-testid="hero-section"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          data-testid="hero-video"
        >
          <source src="/media/deadlift.webm" type="video/webm" />
          <source src="/media/deadlift.mp4" type="video/mp4" />
        </video>

        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-black pointer-events-none"
        />

        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.75)_100%)]" />

        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-[#0a0a0a]" />

        <motion.div
          style={{ opacity: subOpacity }}
          className="absolute top-24 md:top-28 left-6 md:left-10 flex items-center gap-3"
        >
          <span className="w-2 h-2 bg-[#e50914] rounded-full animate-pulse" />
          <span className="text-[11px] tracking-[0.35em] uppercase text-white/80">
            Live Heavy · Train Hard
          </span>
        </motion.div>

        <motion.div
          style={{ y: titleY, scale: titleScale, opacity: titleOpacity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <h1
            className="font-display text-white text-center leading-[0.82] uppercase pointer-events-none"
            style={{ fontSize: "clamp(72px, 17vw, 260px)" }}
            data-testid="hero-title"
          >
            Forge <span className="text-[#e50914]">Iron</span>
            <br />
            Will.
          </h1>
        </motion.div>

        <motion.div
          style={{ opacity: subOpacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase text-white/70">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-10 bg-white/40"
          />
        </motion.div>

        <motion.div
          style={{ y: endLineY, opacity: endLineOpacity }}
          className="absolute inset-x-0 bottom-24 md:bottom-32 flex flex-col items-center gap-4 px-6 text-center"
        >
          <p className="font-display text-white text-4xl md:text-6xl uppercase tracking-tight">
            One Hour. <span className="text-[#e50914]">Zero Excuses.</span>
          </p>
          <p className="text-white/60 text-sm md:text-base max-w-xl">
            1H FITNESS is a performance gym built for people who show up — even when it's hard.
          </p>
        </motion.div>

        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/90 pointer-events-none">
            <div className="w-8 h-8 border-2 border-white/20 border-t-[#e50914] rounded-full animate-spin" />
          </div>
        )}
      </div>
    </section>
  );
}
