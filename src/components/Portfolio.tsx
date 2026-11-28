import type { Content } from "@/content/types";

// Placeholder tiles: one per kind of occasion, until real photographs are added.
const looks = [
  { accent: "rgba(212,165,165,0.28)", base: "#2a1f15" },
  { accent: "rgba(201,169,110,0.25)", base: "#20191a" },
  { accent: "rgba(139,115,85,0.3)", base: "#1a1f20" },
  { accent: "rgba(212,165,165,0.22)", base: "#201a2a" },
  { accent: "rgba(201,169,110,0.2)", base: "#201f1a" },
];

export default function Portfolio({ t }: { t: Content }) {
  const m = t.moments;
  return (
    <section id="moments" className="py-32 px-6 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <p className="f-label text-[#C9A96E] text-[9px] tracking-[0.4em] uppercase mb-5">{m.eyebrow}</p>
            <h2 className="f-display text-[#1C1C1E] text-4xl md:text-5xl font-light">{m.title}</h2>
          </div>
          <a
            href="#contact"
            className="f-label mt-8 md:mt-0 text-[9px] tracking-[0.25em] uppercase text-[#8B7355] hover:text-[#C9A96E] transition-colors duration-300 self-start md:self-auto"
          >
            {m.link}
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {m.tiles.map((tile, i) => {
            const look = looks[i % looks.length];
            const featured = i === 0;
            return (
              <div
                key={tile.title}
                className={`group relative overflow-hidden ${featured ? "md:col-span-2 md:row-span-2 min-h-[420px]" : "aspect-[4/3]"}`}
                style={{
                  background: `radial-gradient(ellipse at ${featured ? "35% 65%" : "60% 40%"}, ${look.accent} 0%, transparent 55%), linear-gradient(135deg, ${look.base} 0%, #1C1C1E 100%)`,
                }}
              >
                <div className="absolute inset-0 bg-[#1C1C1E]/0 group-hover:bg-[#1C1C1E]/30 transition-all duration-500" />
                <div className={`absolute bottom-0 left-0 right-0 ${featured ? "p-8" : "p-5"}`}>
                  <p className="f-label text-[#C9A96E] text-[9px] tracking-[0.25em] uppercase mb-2">{tile.category}</p>
                  <p className={`f-display text-white font-light ${featured ? "text-3xl" : "text-xl"}`}>{tile.title}</p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="f-body mt-10 text-center text-[#1C1C1E]/40 text-xs tracking-[0.15em]">{m.note}</p>
      </div>
    </section>
  );
}
