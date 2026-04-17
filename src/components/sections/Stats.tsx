"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const stats = [
  { target: 500, suffix: "+", label: "Projects Completed", description: "Residential and commercial" },
  { target: 15, suffix: "+", label: "Years in Business", description: "Trusted across Peel Region" },
  { target: 3, suffix: "", label: "Cities Served", description: "Mississauga · Brampton · Caledon" },
  { target: 100, suffix: "%", label: "Client Satisfaction", description: "Built on referrals" },
];

function Counter({
  target,
  suffix,
  inView,
}: {
  target: number;
  suffix: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame: number;
    const start = performance.now();
    const duration = 1800;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else setCount(target);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-[#080807] border-y border-white/8 py-14 md:py-36 px-6 md:px-10 relative overflow-hidden">

      {/* Watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden
      >
        <span
          className="font-bebas text-white/[0.03] leading-none tracking-widest"
          style={{ fontSize: "clamp(8rem, 25vw, 28rem)" }}
        >
          PEEL
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto">
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="bg-[#080807] px-5 md:px-12 py-8 md:py-16 flex flex-col gap-2 md:gap-3"
            >
              <div
                className="font-bebas text-amber-400 leading-none"
                style={{ fontSize: "clamp(3rem, 5vw, 5.5rem)" }}
              >
                <Counter target={stat.target} suffix={stat.suffix} inView={inView} />
              </div>
              <div className="text-white text-xs md:text-sm font-semibold tracking-wide leading-snug">
                {stat.label}
              </div>
              <div className="text-zinc-500 text-[10px] md:text-xs font-mono tracking-wider leading-snug">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
