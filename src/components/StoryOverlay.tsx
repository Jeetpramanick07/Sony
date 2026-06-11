"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function StoryOverlay() {
  // We attach useScroll to the window since the body scrolls
  const { scrollYProgress } = useScroll();

  // Scroll mapping per section based on user prompt beats
  // HERO (0 - 15%)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  // ENGINEERING REVEAL (15% - 40%)
  const engOpacity = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [0, 1, 1, 0]);
  const engX = useTransform(scrollYProgress, [0.15, 0.2], [-50, 0]);

  // NOISE CANCELLING & MICROPHONES (40% - 65%)
  const ncOpacity = useTransform(scrollYProgress, [0.4, 0.45, 0.6, 0.65], [0, 1, 1, 0]);
  const ncX = useTransform(scrollYProgress, [0.4, 0.45], [50, 0]);

  // SOUND & UPSCALING (65% - 85%)
  const soundOpacity = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [0, 1, 1, 0]);
  const soundY = useTransform(scrollYProgress, [0.65, 0.7], [50, 0]);

  // REASSEMBLY & CTA (85% - 100%)
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.9, 1], [0, 1, 1]);
  const ctaY = useTransform(scrollYProgress, [0.85, 0.9], [50, 0]);

  return (
    <div className="absolute inset-0 z-10 max-w-7xl mx-auto px-6 pointer-events-none flex flex-col justify-center h-full">
      
      {/* HERO SECTION */}
      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="absolute inset-x-0 top-1/3 flex flex-col items-center text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4">
          Sony WH‑1000XM6
        </h1>
        <h2 className="text-2xl md:text-3xl text-white/90 font-medium mb-6">
          Silence, perfected.
        </h2>
        <p className="text-lg md:text-xl text-white/60 max-w-2xl">
          Flagship wireless noise cancelling, re‑engineered for a world that never stops.
        </p>
      </motion.div>

      {/* ENGINEERING REVEAL */}
      <motion.div
        style={{ opacity: engOpacity, x: engX }}
        className="absolute left-6 md:left-12 top-1/3 flex flex-col items-start max-w-md text-left"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70 mb-6">
          Precision-engineered <br /> for silence.
        </h2>
        <p className="text-lg text-white/60 mb-4">
          Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.
        </p>
        <p className="text-lg text-white/60">
          Every component is tuned for balance, power, and comfort—hour after hour.
        </p>
      </motion.div>

      {/* NOISE CANCELLING */}
      <motion.div
        style={{ opacity: ncOpacity, x: ncX }}
        className="absolute right-6 md:right-12 top-1/3 flex flex-col items-end max-w-md text-right"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-[#00D6FF]/80 mb-6">
          Adaptive noise <br /> cancelling, redefined.
        </h2>
        <ul className="text-lg text-white/60 space-y-4">
          <li>Multi-microphone array listens in every direction.</li>
          <li>Real-time noise analysis adjusts to your environment.</li>
          <li>Your music stays pure—planes, trains, and crowds fade away.</li>
        </ul>
      </motion.div>

      {/* SOUND & UPSCALING */}
      <motion.div
        style={{ opacity: soundOpacity, y: soundY }}
        className="absolute left-6 md:left-12 bottom-1/3 flex flex-col items-start max-w-md text-left"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
          Immersive, <br /> lifelike sound.
        </h2>
        <p className="text-lg text-white/60 mb-4">
          High-performance drivers unlock detail, depth, and texture in every track.
        </p>
        <p className="text-lg text-white/60">
          AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.
        </p>
      </motion.div>

      {/* REASSEMBLY & CTA */}
      <motion.div
        style={{ opacity: ctaOpacity, y: ctaY }}
        className="absolute inset-x-0 bottom-[15%] flex flex-col items-center text-center pointer-events-auto"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
          Hear everything. Feel nothing else.
        </h2>
        <p className="text-xl text-white/60 mb-10">
          WH‑1000XM6. Designed for focus, crafted for comfort.
        </p>
        <div className="flex items-center gap-6">
          <button className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-white/90 transition-colors">
            Experience WH‑1000XM6
          </button>
          <a href="#" className="text-white/60 hover:text-white transition-colors underline-offset-4 hover:underline">
            See full specs
          </a>
        </div>
        <p className="mt-8 text-sm text-white/40">
          Engineered for airports, offices, and everything in between.
        </p>
      </motion.div>

    </div>
  );
}
