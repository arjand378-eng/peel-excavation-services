// Server component — no browser APIs used
const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  "Excavation",
  "Demolition",
  "Foundation Digging",
  "Grading",
  "Land Clearing",
];

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#080807] border-t border-white/8 px-6 md:px-10 pt-16 md:pt-20 pb-8">
      <div className="max-w-[1400px] mx-auto">

        {/* Top: logo + columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-8 pb-12 md:pb-16 border-b border-white/8">

          {/* Logo + tagline */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-7 h-7 bg-amber-400 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                  <path d="M2 17L6 7L11 12L15 4L18 17H2Z" fill="#0f0f0d" />
                </svg>
              </div>
              <div className="font-bebas leading-none tracking-widest text-white">
                <span className="text-base block">PEEL</span>
                <span className="text-base block text-amber-400">EXCAVATION</span>
              </div>
            </a>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-[200px]">
              Peel Region&apos;s trusted excavation and demolition specialists.
            </p>
            <a
              href="tel:6475019444"
              className="inline-block mt-5 text-amber-400 font-mono text-sm tracking-wider hover:text-amber-300 transition-colors"
            >
              (647) 501-9444
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-[0.25em] uppercase mb-5 font-mono">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-zinc-500 text-sm hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-[0.25em] uppercase mb-5 font-mono">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-zinc-500 text-sm hover:text-white transition-colors duration-300"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service area */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-[0.25em] uppercase mb-5 font-mono">
              Service Area
            </h4>
            <ul className="flex flex-col gap-3 text-zinc-500 text-sm">
              <li>Mississauga, ON</li>
              <li>Brampton, ON</li>
              <li>Caledon, ON</li>
              <li>Peel Region</li>
            </ul>
            <a
              href="mailto:contracta2172@outlook.com"
              className="inline-block mt-5 text-zinc-500 text-xs font-mono hover:text-amber-400 transition-colors duration-300 break-all"
            >
              contracta2172@outlook.com
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8">
          <p className="text-zinc-600 text-xs font-mono tracking-wider">
            © {year} PEEL EXCAVATION SERVICES. ALL RIGHTS RESERVED.
          </p>
          <p className="text-zinc-700 text-xs font-mono tracking-wider">
            PEEL REGION, ONTARIO · EST. 2009
          </p>
        </div>
      </div>
    </footer>
  );
}
