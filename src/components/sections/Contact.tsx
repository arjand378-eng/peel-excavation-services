"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

const services = [
  "Excavation",
  "Demolition",
  "Foundation Digging",
  "Grading",
  "Land Clearing",
  "Other",
];

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      service: (form.elements.namedItem("service") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error ?? "Something went wrong.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Could not send message. Please call us directly.");
    }
  };

  return (
    <section id="contact" className="bg-[#0f0f0d] border-t border-white/8 py-28 md:py-40 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">

        {/* Grid: text left, form right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-[1px] bg-amber-400" />
              <span className="text-amber-400 text-sm font-bold tracking-[0.3em] uppercase font-mono">
                Get in Touch
              </span>
            </div>

            <h2
              className="font-bebas text-white leading-none tracking-wide mb-8"
              style={{ fontSize: "clamp(3rem, 5.5vw, 6rem)" }}
            >
              READY TO<br />
              BREAK<br />
              <span className="text-amber-400">GROUND?</span>
            </h2>

            <p className="text-zinc-200 text-base leading-relaxed max-w-sm mb-12">
              Tell us about your project. We respond within one business day with a free, no-obligation quote.
            </p>

            <div className="flex flex-col gap-6">
              <a href="tel:6475019444" className="flex items-center gap-4 group">
                <div className="w-10 h-10 border border-white/30 flex items-center justify-center group-hover:border-amber-400 transition-colors duration-300">
                  <svg className="w-4 h-4 text-zinc-300 group-hover:text-amber-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <div className="text-white font-semibold text-base">(647) 501-9444</div>
                  <div className="text-zinc-400 text-xs font-mono tracking-wider mt-0.5">Call or Text</div>
                </div>
              </a>

              <a href="mailto:contracta2172@outlook.com" className="flex items-center gap-4 group">
                <div className="w-10 h-10 border border-white/30 flex items-center justify-center group-hover:border-amber-400 transition-colors duration-300">
                  <svg className="w-4 h-4 text-zinc-300 group-hover:text-amber-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <div className="text-white font-semibold text-base">contracta2172@outlook.com</div>
                  <div className="text-zinc-400 text-xs font-mono tracking-wider mt-0.5">Email Us</div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-white/30 flex items-center justify-center">
                  <svg className="w-4 h-4 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-white font-semibold text-base">Mississauga · Brampton · Caledon</div>
                  <div className="text-zinc-400 text-xs font-mono tracking-wider mt-0.5">Peel Region, Ontario</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            {status === "success" ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 border border-amber-400/20">
                <div className="w-12 h-12 bg-amber-400 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="font-bebas text-white text-3xl tracking-wide mb-3">Message Sent</h3>
                <p className="text-zinc-400 text-sm max-w-xs">
                  We&apos;ll get back to you within one business day with a free quote.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-zinc-400 text-xs font-mono tracking-widest uppercase">Name</label>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="John Smith"
                      className="bg-transparent border border-white/10 px-4 py-3 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-400 transition-colors duration-300"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-zinc-400 text-xs font-mono tracking-widest uppercase">Phone</label>
                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder="(647) 000-0000"
                      className="bg-transparent border border-white/10 px-4 py-3 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-400 transition-colors duration-300"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-zinc-400 text-xs font-mono tracking-widest uppercase">Email</label>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="bg-transparent border border-white/10 px-4 py-3 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-400 transition-colors duration-300"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-zinc-400 text-xs font-mono tracking-widest uppercase">Service Needed</label>
                  <select
                    name="service"
                    required
                    defaultValue=""
                    className="bg-[#0f0f0d] border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400 transition-colors duration-300 appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select a service</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-zinc-400 text-xs font-mono tracking-widest uppercase">Project Details</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us about your project, location, and timeline..."
                    className="bg-transparent border border-white/10 px-4 py-3 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-400 transition-colors duration-300 resize-none"
                  />
                </div>

                {status === "error" && (
                  <p className="text-red-400 text-xs font-mono">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-2 w-full py-4 bg-amber-400 text-black font-bold text-sm tracking-[0.2em] uppercase hover:bg-amber-300 active:scale-[0.98] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? "SENDING..." : "SEND REQUEST"}
                </button>

                <p className="text-zinc-600 text-xs font-mono text-center tracking-wider">
                  FREE QUOTE · NO OBLIGATION · RESPONDS WITHIN 24HRS
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
