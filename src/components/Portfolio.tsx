const projects = [
  {
    id: 1,
    title: "Sophie & Alexandre",
    location: "Hôtel de Paris, Monte-Carlo",
    category: "Full Wedding Direction",
    span: "col-span-2 row-span-2",
    aspect: "aspect-square",
    gradient: "from-[#2a1f15] via-[#1C1C1E] to-[#2d2416]",
    accent: "rgba(201,169,110,0.25)",
  },
  {
    id: 2,
    title: "Isabelle & Thomas",
    location: "Villa Ephrussi de Rothschild, Cap Ferrat",
    category: "Floral Architecture",
    span: "col-span-1 row-span-1",
    aspect: "aspect-[4/3]",
    gradient: "from-[#20191a] via-[#1C1C1E] to-[#231d1e]",
    accent: "rgba(212,165,165,0.25)",
  },
  {
    id: 3,
    title: "Camille & Rafael",
    location: "Château de Vaux-le-Vicomte, Paris",
    category: "Venue Transformation",
    span: "col-span-1 row-span-1",
    aspect: "aspect-[4/3]",
    gradient: "from-[#1a1f20] via-[#1C1C1E] to-[#15201f]",
    accent: "rgba(139,115,85,0.3)",
  },
  {
    id: 4,
    title: "Margaux & Pierre",
    location: "Four Seasons, Cap-Ferrat",
    category: "Couture Table Design",
    span: "col-span-1 row-span-1",
    aspect: "aspect-[3/4]",
    gradient: "from-[#201a2a] via-[#1C1C1E] to-[#1a1520]",
    accent: "rgba(201,169,110,0.2)",
  },
  {
    id: 5,
    title: "Céline & Marco",
    location: "Palazzo Corsini, Florence",
    category: "Destination Wedding",
    span: "col-span-1 row-span-1",
    aspect: "aspect-[3/4]",
    gradient: "from-[#201f1a] via-[#1C1C1E] to-[#201e18]",
    accent: "rgba(212,165,165,0.2)",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 px-6 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <p
              className="text-[#C9A96E] text-[9px] tracking-[0.4em] uppercase mb-5"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
            >
              Portfolio
            </p>
            <h2
              className="text-[#1C1C1E] text-4xl md:text-5xl font-light"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Selected Work
            </h2>
          </div>
          <a
            href="#contact"
            className="mt-8 md:mt-0 font-montserrat text-[9px] tracking-[0.25em] uppercase text-[#8B7355] hover:text-[#C9A96E] transition-colors duration-300 self-start md:self-auto"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
          >
            View All Projects →
          </a>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Large featured piece */}
          <div className="md:col-span-2 md:row-span-2 group relative overflow-hidden cursor-pointer">
            <div
              className="w-full h-full min-h-[420px]"
              style={{
                background: `radial-gradient(ellipse at 35% 65%, rgba(201,169,110,0.25) 0%, transparent 55%), linear-gradient(135deg, #2a1f15 0%, #1C1C1E 60%, #2d2416 100%)`,
                minHeight: "420px",
              }}
            />
            <div className="absolute inset-0 bg-[#1C1C1E]/0 group-hover:bg-[#1C1C1E]/50 transition-all duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
              <p className="text-[#C9A96E] text-[9px] tracking-[0.25em] uppercase mb-2" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}>
                Full Wedding Direction
              </p>
              <p className="text-white text-2xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}>
                Sophie & Alexandre
              </p>
              <p className="text-white/50 text-xs mt-1" style={{ fontFamily: "'Jost', sans-serif" }}>
                Hôtel de Paris, Monte-Carlo
              </p>
            </div>
          </div>

          {/* Smaller pieces */}
          {projects.slice(1).map((p) => (
            <div key={p.id} className="group relative overflow-hidden cursor-pointer">
              <div
                className="w-full"
                style={{
                  background: `radial-gradient(ellipse at 60% 40%, ${p.accent} 0%, transparent 55%), linear-gradient(135deg, ${p.gradient.split(" ")[0].replace("from-[", "").replace("]", "")} 0%, #1C1C1E 100%)`,
                  aspectRatio: "4/3",
                }}
              />
              <div className="absolute inset-0 bg-[#1C1C1E]/0 group-hover:bg-[#1C1C1E]/50 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <p className="text-[#C9A96E] text-[9px] tracking-[0.2em] uppercase mb-1" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}>
                  {p.category}
                </p>
                <p className="text-white text-lg" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}>
                  {p.title}
                </p>
                <p className="text-white/50 text-xs mt-0.5" style={{ fontFamily: "'Jost', sans-serif" }}>
                  {p.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Press strip */}
        <div className="mt-20 pt-10 border-t border-[#C9A96E]/15">
          <p
            className="text-center text-[#1C1C1E]/30 text-[9px] tracking-[0.4em] uppercase mb-8"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
          >
            As Seen In
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {["VOGUE", "TATLER", "HELLO!", "BRIDES", "HELLO! FASHION", "CÔTE MAGAZINE"].map((pub) => (
              <span
                key={pub}
                className="text-[#1C1C1E]/25 text-xs tracking-[0.3em]"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
              >
                {pub}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
