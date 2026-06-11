"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#050505]/75 backdrop-blur-md border-b border-white/5"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="text-white/90 font-medium tracking-wide text-sm">
          WH-1000XM6
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center space-x-8 text-xs font-medium tracking-wide">
          {["Overview", "Technology", "Noise Cancelling", "Specs", "Buy"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-white/60 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div>
          <button className="relative group overflow-hidden rounded-full px-4 py-1.5 bg-white/5 border border-white/10 hover:border-sony-blue/50 transition-all">
            <span className="text-xs font-medium text-white group-hover:text-sony-cyan transition-colors z-10 relative">
              Experience
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-sony-blue/20 to-sony-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
