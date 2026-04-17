"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const ease = [0.16, 1, 0.3, 1] as const;

const services = [
  {
    id: "01",
    name: "Excavation",
    headline: "PRECISION EXCAVATION",
    description:
      "Full-scale site excavation for residential, commercial, and industrial projects. We handle everything from initial site clearing to final grade, operating high-capacity equipment with surgical accuracy.",
    bullets: ["Site preparation & clearing", "Trenching & bulk excavation", "Basement & pool excavation", "Rock breaking"],
    image: "/images/IMG_8778.JPG",
    filter: "brightness(0.85) contrast(110%)",
  },
  {
    id: "02",
    name: "Demolition",
    headline: "CONTROLLED DEMOLITION",
    description:
      "Safe, efficient demolition services for structures of all sizes. Our team ensures clean removal with minimal disruption to surrounding areas, handling debris removal and site cleanup.",
    bullets: ["Structural demolition", "Concrete breaking & removal", "Interior strip-out", "Debris hauling"],
    image: "/images/IMG_8783.JPG",
    filter: "brightness(0.8) contrast(115%)",
  },
  {
    id: "03",
    name: "Foundation Digging",
    headline: "FOUNDATION DIGGING",
    description:
      "Deep foundation excavation to exact engineer specifications. We work closely with structural engineers to ensure every dig meets code, with walls that are clean, plumb, and ready for forming.",
    bullets: ["Basement foundations", "Footings & grade beams", "Waterproofing prep", "Shoring & bracing"],
    image: "/images/IMG_8786.JPG",
    filter: "brightness(0.75) contrast(112%)",
  },
  {
    id: "04",
    name: "Grading",
    headline: "SITE GRADING",
    description:
      "Land grading and levelling that sets the stage for every project. Proper drainage and slope management built to spec, ensuring long-term stability and water management.",
    bullets: ["Rough & finish grading", "Drainage solutions", "Slope stabilization", "Topsoil placement"],
    image: "/images/IMG_8784.JPG",
    filter: "brightness(0.82) contrast(108%)",
  },
  {
    id: "05",
    name: "Land Clearing",
    headline: "LAND CLEARING",
    description:
      "Complete lot clearing and preparation, from mature trees to brush and stumps. We leave your site ready for the next phase, clean, clear, and on schedule.",
    bullets: ["Tree & stump removal", "Brush clearing", "Lot preparation", "Topsoil stripping"],
    image: "/images/IMG_8780.JPG",
    filter: "brightness(0.85) contrast(110%)",
  },
];

function ServiceRow({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const imgWrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isReversed = index % 2 !== 0;

  useEffect(() => {
    if (!imgWrapperRef.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgWrapperRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
    return () => ctx.revert();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease }}
      className={`grid grid-cols-1 md:grid-cols-2 border-b border-white/8 ${
        isReversed ? "md:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3] md:aspect-auto md:min-h-[480px]">
        <div
          ref={imgWrapperRef}
          className="absolute inset-0 scale-[1.2]"
          style={{ filter: service.filter }}
        >
          <Image
            src={service.image}
            alt={`${service.name} services in Peel Region, Ontario`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <span className="font-mono text-amber-400/60 text-xs tracking-[0.3em]">
            [ {service.id} ]
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col justify-center px-6 md:px-16 py-10 md:py-20">
        <h3
          className="font-bebas text-white leading-none tracking-wide mb-6"
          style={{ fontSize: "clamp(2.5rem, 4vw, 4.5rem)" }}
        >
          {service.headline}
        </h3>
        <p className="text-zinc-200 text-lg leading-relaxed mb-8">
          {service.description}
        </p>
        <ul className="space-y-3 mb-6 md:mb-10">
          {service.bullets.map((b) => (
            <li key={b} className="flex items-center gap-4 text-zinc-200 text-base">
              <span className="w-5 h-[2px] bg-amber-400 shrink-0" />
              {b}
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-amber-400 text-sm font-bold tracking-[0.2em] uppercase group/link w-fit"
        >
          <span>Learn More</span>
          <span className="transition-transform duration-300 group-hover/link:translate-x-1">
            ///
          </span>
        </a>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-[#0f0f0d] border-t border-white/8">
      {/* Section header */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-12 md:py-28">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-8 h-[1px] bg-amber-400" />
              <span className="text-amber-400 text-sm font-bold tracking-[0.3em] uppercase font-mono">
                What We Do
              </span>
            </div>
            <h2
              className="font-bebas text-white leading-none tracking-wide"
              style={{ fontSize: "clamp(2.5rem, 5vw, 5.5rem)" }}
            >
              OUR SERVICES
            </h2>
          </div>
          <a
            href="#contact"
            className="px-6 py-3 border border-white/20 text-white text-xs font-bold tracking-[0.2em] uppercase hover:border-amber-400 hover:text-amber-400 transition-all duration-300"
          >
            All Services
          </a>
        </div>
      </div>

      {/* Service rows */}
      <div className="border-t border-white/8">
        {services.map((service, index) => (
          <ServiceRow key={service.id} service={service} index={index} />
        ))}
      </div>
    </section>
  );
}
