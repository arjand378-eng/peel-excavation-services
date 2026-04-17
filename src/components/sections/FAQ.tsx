"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const faqs = [
  {
    question: "Do you provide free estimates?",
    answer:
      "Yes. We offer free, no-obligation quotes on all projects. Contact us by phone at (647) 501-9444 or fill out our online form and we will get back to you within one business day with a detailed, itemized estimate based on your specific site and scope.",
  },
  {
    question: "What areas do you service?",
    answer:
      "We primarily serve Mississauga, Brampton, and Caledon within Peel Region, Ontario. For larger commercial or industrial projects, we may service surrounding areas including Vaughan, Oakville, and Bolton. Contact us to confirm your location before booking.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Yes. Peel Excavation Services is fully licensed and carries comprehensive liability insurance for all project types. We comply with all Ontario Ministry of Labour safety regulations and contractor requirements on every job site, and our operators hold the required certifications.",
  },
  {
    question: "How long does a typical excavation project take?",
    answer:
      "Project timelines vary based on scope and soil conditions. A standard residential basement dig typically takes 1 to 3 days. Foundation and footing work usually runs 2 to 5 days. Larger commercial site excavation or land clearing projects may take 1 to 3 weeks. You will receive a firm timeline with your written quote.",
  },
  {
    question: "Do you handle permits?",
    answer:
      "We advise on what permits are required for your project and work closely with your general contractor or engineer. Permit applications are typically the responsibility of the property owner or GC, but we provide all site documentation, dig depths, and equipment specs needed to support the application process.",
  },
  {
    question: "What is the difference between excavation and grading?",
    answer:
      "Excavation is the process of digging and removing earth to create space, such as a basement hole, trench for utilities, or pool cavity. Grading is the process of reshaping and levelling the existing ground surface for proper drainage, slope management, and site readiness. Many projects require both, and we handle each phase in sequence.",
  },
  {
    question: "Can you work in tight spaces or urban residential lots?",
    answer:
      "Yes. We operate compact and mini excavators specifically designed for tight residential lots, narrow side yards, and urban sites where full-size machinery cannot access. If you have limited clearance or access restrictions, tell us upfront and we will assess the best equipment approach during your site consultation.",
  },
  {
    question: "What soil and ground conditions can you handle?",
    answer:
      "We work in all common Ontario ground conditions including clay, sandy loam, gravel, fill, and compacted subgrade. For hard clay, bedrock, or large buried debris, we factor this into your quote after a site visit. We carry hydraulic breakers and specialized attachments for difficult ground when needed.",
  },
  {
    question: "Do you remove the excavated soil and debris?",
    answer:
      "Yes. Soil and debris removal and off-site disposal is included in our standard service packages. We haul everything away in our own dump trucks and dispose of material at licensed facilities. If you want excavated topsoil retained for landscaping purposes, just let us know before we start.",
  },
  {
    question: "How do I prepare my site before you arrive?",
    answer:
      "Make sure the access path for our equipment is clear of vehicles, temporary fencing, and portable obstacles. For any dig that goes below 30 cm, Ontario law requires you to contact ON1Call (1-800-400-2255 or on1call.ca) to locate underground utilities at least 5 business days before we start. We will confirm all of this with you before mobilizing.",
  },
  {
    question: "Do you offer emergency or rush excavation services?",
    answer:
      "In many cases, yes. If you are dealing with a flooding situation, failed foundation drain, or burst utility line that requires urgent excavation, call us directly at (647) 501-9444. We prioritize emergency calls and can often mobilize within 24 to 48 hours depending on equipment availability.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept e-transfer, cheque, and cash. For larger commercial projects, we can arrange milestone-based billing tied to project phases. A deposit is typically required to confirm your booking date and mobilize equipment. Full payment terms will be outlined in your written contract.",
  },
];

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.04, ease }}
      className="border-b border-white/10"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between py-7 text-left gap-6 group"
        aria-expanded={open}
      >
        <span className="text-white font-semibold text-base md:text-lg leading-snug group-hover:text-amber-400 transition-colors duration-300 pr-4">
          {question}
        </span>
        <span
          className={`shrink-0 w-8 h-8 border border-white/20 flex items-center justify-center transition-all duration-300 group-hover:border-amber-400 ${
            open ? "bg-amber-400 border-amber-400 rotate-45" : ""
          }`}
        >
          <svg
            className={`w-3 h-3 transition-colors duration-300 ${open ? "text-black" : "text-white"}`}
            fill="none"
            viewBox="0 0 12 12"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" d="M6 1v10M1 6h10" />
          </svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="overflow-hidden"
          >
            <p className="text-zinc-300 text-base leading-relaxed pb-8 max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="bg-[#080807] border-t border-white/8 py-16 md:py-48 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 mb-10 md:mb-28">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-[1px] bg-amber-400" />
              <span className="text-amber-400 text-sm font-bold tracking-[0.3em] uppercase font-mono">
                Common Questions
              </span>
            </div>
            <h2
              className="font-bebas text-white leading-none tracking-wide"
              style={{ fontSize: "clamp(3.5rem, 6vw, 7rem)" }}
            >
              FREQUENTLY<br />
              ASKED<br />
              <span className="text-amber-400">QUESTIONS</span>
            </h2>
          </div>
          <div className="flex items-end">
            <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-md">
              Everything you need to know before starting your project. Can&apos;t find your answer? Call us directly at{" "}
              <a href="tel:6475019444" className="text-amber-400 hover:underline">
                (647) 501-9444
              </a>
              .
            </p>
          </div>
        </div>

        {/* FAQ list */}
        <div className="border-t border-white/10">
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              index={i}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="mt-16 pt-16 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <p className="text-zinc-400 text-base">
            Still have questions? We are happy to talk through your project.
          </p>
          <a
            href="#contact"
            className="px-8 py-4 bg-amber-400 text-black font-bold text-xs tracking-[0.2em] uppercase hover:bg-amber-300 transition-all duration-300 shrink-0"
          >
            Get a Free Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
}
