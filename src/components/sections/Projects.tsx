"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const projects = [
  {
    id: "001",
    title: "Structural Demolition",
    location: "Brampton, ON",
    type: "Demolition",
    image: "/images/project-demolition.jpg",
    span: "md:col-span-2",
    filter: "brightness(0.72) contrast(112%) saturate(75%)",
    objectPosition: "center center",
  },
  {
    id: "002",
    title: "Residential Foundation Dig",
    location: "Mississauga, ON",
    type: "Foundation",
    image: "/images/IMG_8781.JPG",
    span: "",
    filter: "brightness(0.88) contrast(110%)",
    objectPosition: "center 20%",
  },
  {
    id: "003",
    title: "Residential Lot Preparation",
    location: "Mississauga, ON",
    type: "Excavation",
    image: "/images/IMG_8782.JPG",
    span: "",
    filter: "brightness(0.85) contrast(108%)",
    objectPosition: "center 30%",
  },
  {
    id: "004",
    title: "Trench Excavation",
    location: "Mississauga, ON",
    type: "Excavation",
    image: "/images/project-excavation.jpg",
    span: "md:col-span-2",
    filter: "brightness(0.72) contrast(115%) saturate(70%)",
    objectPosition: "center center",
  },
  {
    id: "005",
    title: "Site Grading",
    location: "Brampton, ON",
    type: "Grading",
    image: "/images/IMG_8785.JPG",
    span: "",
    filter: "brightness(0.85) contrast(108%)",
    objectPosition: "center center",
  },
  {
    id: "006",
    title: "Manual Utility Excavation",
    location: "Brampton, ON",
    type: "Excavation",
    image: "/images/project-ground.jpg",
    span: "md:col-span-2",
    filter: "brightness(0.72) contrast(112%) saturate(75%)",
    objectPosition: "center 30%",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0f0f0d] py-16 md:py-40 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="flex items-end justify-between flex-wrap gap-6 mb-10 md:mb-16"
        >
          <div>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-8 h-[1px] bg-amber-400" />
              <span className="text-amber-400 text-sm font-bold tracking-[0.3em] uppercase font-mono">
                Our Work
              </span>
            </div>
            <h2
              className="font-bebas text-white leading-none tracking-wide"
              style={{ fontSize: "clamp(2.5rem, 5vw, 5.5rem)" }}
            >
              RECENT PROJECTS
            </h2>
          </div>
          <a
            href="#contact"
            className="px-6 py-3 border border-white/20 text-white text-xs font-bold tracking-[0.2em] uppercase hover:border-amber-400 hover:text-amber-400 transition-all duration-300"
          >
            Start a Project
          </a>
        </motion.div>

        {/* Grid — fixed height cells so portrait + landscape photos both work */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08, ease }}
              className={`relative overflow-hidden h-[220px] md:h-[420px] group cursor-pointer bg-[#0f0f0d] ${project.span}`}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes={project.span ? "(max-width: 768px) 100vw, 67vw" : "(max-width: 768px) 100vw, 33vw"}
                className="object-cover transition-all duration-700 ease-out group-hover:scale-105"
                style={{ filter: project.filter, objectPosition: project.objectPosition }}
              />

              {/* Default overlay */}
              <div className="absolute inset-0 bg-black/30 transition-opacity duration-500 group-hover:opacity-0" />

              {/* Hover overlay — desktop only */}
              <div className="hidden md:flex absolute inset-0 bg-black/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100 flex-col justify-end p-8">
                <span className="font-mono text-amber-400 text-xs tracking-[0.3em] mb-2">
                  [ {project.id} ] — {project.type}
                </span>
                <h3 className="font-bebas text-white text-3xl tracking-wide leading-none">
                  {project.title}
                </h3>
                <p className="text-zinc-400 text-xs font-mono tracking-wider mt-2">
                  {project.location}
                </p>
              </div>

              {/* Permanent info bar — mobile only */}
              <div className="md:hidden absolute bottom-0 left-0 right-0 bg-black/75 px-3 py-2">
                <span className="font-mono text-amber-400 text-[9px] tracking-[0.25em] block leading-none mb-0.5">
                  {project.type.toUpperCase()}
                </span>
                <h3 className="font-bebas text-white text-sm tracking-wide leading-tight">
                  {project.title}
                </h3>
              </div>

              {/* Corner tag */}
              <div className="absolute top-4 left-4">
                <span className="font-mono text-white/40 text-[10px] tracking-[0.2em]">
                  {project.type.toUpperCase()}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
