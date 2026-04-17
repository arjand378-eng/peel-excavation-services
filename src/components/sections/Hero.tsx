"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section className="min-h-[100dvh] bg-[#0f0f0d] flex flex-col px-4 md:px-6 lg:px-8 pt-4 overflow-x-hidden">
      {/* Inset frame — dark background shows around all edges */}
      <div className="relative flex-1 rounded-3xl overflow-hidden min-h-[92dvh]">

        {/* Video background */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/excavation.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="/images/IMG_8778.JPG"
        />

        {/* Layered overlays for depth and text legibility */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

        {/* Centered content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 md:px-16 lg:px-24">

          {/* Location label */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease }}
            className="text-amber-400 text-xs md:text-sm font-semibold tracking-[0.3em] uppercase mb-5"
          >
            Mississauga · Brampton · Caledon
          </motion.p>

          {/* Main heading — Bebas Neue, max 2-3 lines */}
          <motion.h1
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
            className="font-bebas text-white leading-[0.95] tracking-wide max-w-5xl w-full"
            style={{ fontSize: "clamp(3.5rem, 7vw, 7.5rem)" }}
          >
            PEEL REGION&apos;S TRUSTED<br />
            EXCAVATION & DEMOLITION
          </motion.h1>

          {/* Amber rule */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            className="mt-6 h-[2px] w-24 bg-amber-400 origin-left"
          />

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease }}
            className="mt-6 text-white text-base md:text-xl max-w-2xl leading-relaxed font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
          >
            Professional excavation, demolition, foundation digging, and grading.
            Built on precision. Delivered on time.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-amber-400 text-black font-semibold text-sm tracking-wide rounded-full hover:bg-amber-300 active:scale-95 transition-all duration-300"
            >
              Get a Free Quote
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white font-semibold text-sm tracking-wide rounded-full hover:bg-white/10 hover:border-white/60 active:scale-95 transition-all duration-300"
            >
              View Our Work
            </a>
          </motion.div>

          {/* Phone number */}
          <motion.a
            href="tel:6475019444"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-8 text-white/80 text-sm hover:text-amber-400 transition-colors duration-300 tracking-widest font-mono drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
          >
            (647) 501-9444
          </motion.a>
        </div>

        {/* Bottom fade — blends inset frame into page */}
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#0f0f0d] to-transparent pointer-events-none" />

        {/* Amber bottom border accent */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-amber-400/40" />
      </div>
    </section>
  );
}
