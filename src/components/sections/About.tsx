"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ease = [0.16, 1, 0.3, 1] as const;

const bodyText =
  "We are Peel Region's most trusted excavation company. Built on precision, delivered on time. Every project is handled from the ground up, serving Mississauga, Brampton, and Caledon with the equipment and expertise to get it done right.";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const words = bodyText.split(" ");

  useEffect(() => {
    const ctx = gsap.context(() => {
      const wordEls = textRef.current?.querySelectorAll<HTMLElement>(".word");
      if (!wordEls || wordEls.length === 0) return;

      gsap.fromTo(
        wordEls,
        { opacity: 0.15, color: "#52525b" },
        {
          opacity: 1,
          color: "#f5f0e8",
          stagger: 0.025,
          ease: "none",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 75%",
            end: "bottom 60%",
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-16 md:py-48 px-6 md:px-10"
    >
      {/* Video background clipped in its own wrapper so overflow-hidden doesn't break ScrollTrigger */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          className="w-full h-full object-cover opacity-20"
          src="/videos/about-bg.mp4"
        />
        <div className="absolute inset-0 bg-[#0f0f0d]/80" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto">

        {/* Two-column layout — label lives inside the left column */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-24 items-start">

          {/* Left — label + large headline */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-[1px] bg-amber-400" />
              <span className="text-amber-400 text-sm font-bold tracking-[0.3em] uppercase font-mono">
                Who We Are
              </span>
            </div>
            <h2
              className="font-bebas text-white leading-[0.88] tracking-wide"
              style={{ fontSize: "clamp(3.8rem, 7vw, 8rem)" }}
            >
              BUILT FROM<br />
              THE GROUND<br />
              <span className="text-amber-400">UP.</span>
            </h2>
          </motion.div>

          {/* Right — scrubbing word reveal, larger and full-width */}
          <div className="flex items-start pt-4 md:pt-16">
            <div
              ref={textRef}
              className="text-lg md:text-xl lg:text-2xl leading-relaxed font-light w-full"
            >
              {words.map((word, i) => (
                <span key={i} className="word inline-block mr-[0.28em]">
                  {word}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
