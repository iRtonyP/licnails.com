"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0A0A]">

      {/* ── Video Background Layer ── */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/watercolor-smoke.mp4" type="video/mp4" />
        </video>
        {/* Subtle dark vignette so edges don't clash with nav */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 85% 85% at 50% 50%, transparent 35%, rgba(10,10,10,0.8) 100%)"
          }}
        />
      </div>

      {/* ── Logo + Buttons ── */}
      <div className="relative z-10 flex flex-col items-center gap-10 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.3, ease: "easeOut" }}
          style={{ width: "clamp(450px, 104vw, 1152px)" }}
        >
          <Image
            src="/lic-nails-logo.png"
            alt="LiC Nails – Life in Color Nails"
            width={720}
            height={720}
            priority
            className="w-full h-auto drop-shadow-[0_0_80px_rgba(147,51,234,0.3)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <a
            href="#contact"
            className="px-10 py-4 bg-gradient-brand text-white font-medium rounded-full transition-all hover:shadow-[0_0_40px_rgba(147,51,234,0.5)] tracking-wider uppercase text-sm"
          >
            Book Your Experience
          </a>
          <a
            href="#services"
            className="px-10 py-4 border border-[#C9A96E]/40 text-[#C9A96E] hover:bg-[#C9A96E]/10 rounded-full transition-all tracking-wider uppercase text-sm"
          >
            View Services
          </a>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
    </section>
  );
}
