const items = [
  "EXCAVATION",
  "DEMOLITION",
  "FOUNDATION DIGGING",
  "GRADING",
  "LAND CLEARING",
];

export default function Marquee() {
  const repeated = [...items, ...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-amber-400/20 bg-[#0f0f0d] py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {repeated.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-6 mx-6">
            <span className="font-bebas text-amber-400 text-xl tracking-[0.25em]">
              {item}
            </span>
            <span className="text-amber-400/40 text-sm">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
