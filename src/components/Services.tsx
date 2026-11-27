const services = [
  {
    number: "01",
    title: "Floral Architecture",
    description:
      "Installations that redefine space. From suspended canopies of garden roses to sculptural centerpieces composed with singular obsession.",
    detail: "Conception · Sourcing · Installation",
  },
  {
    number: "02",
    title: "Venue Transformation",
    description:
      "We consider the architecture, the light, the season. Every surface becomes an intention, every threshold a moment of arrival.",
    detail: "Concept · Lighting · Drapery · Styling",
  },
  {
    number: "03",
    title: "Couture Table Design",
    description:
      "Custom linen, heritage porcelain, bespoke menus. A table set at La Maison Arrivée is not laid — it is composed.",
    detail: "Linen · Tableware · Florals · Stationery",
  },
  {
    number: "04",
    title: "Full Wedding Direction",
    description:
      "Complete atelier service from first vision to last dance. We carry the complexity so you may inhabit only the joy.",
    detail: "Planning · Design · Coordination · Day-of",
  },
  {
    number: "05",
    title: "Private Event Curation",
    description:
      "Anniversaries, intimate gatherings, landmark evenings. Occasions that deserve the same precision as the grandest celebration.",
    detail: "Design · Logistics · Styling · Coordination",
  },
  {
    number: "06",
    title: "Destination Weddings",
    description:
      "The Côte d'Azur. The Tuscan hills. The Greek islands. Wherever your story calls, we arrive with the full maison behind us.",
    detail: "Monaco · Paris · Cannes · Florence · Santorini",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 bg-[#F5F0E8]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <p
            className="text-[#C9A96E] text-[9px] tracking-[0.4em] uppercase mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
          >
            L&apos;Atelier
          </p>
          <h2
            className="text-[#1C1C1E] text-4xl md:text-5xl font-light"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Our Services
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="w-16 h-px bg-[#C9A96E]/30" />
            <div className="w-1 h-1 rounded-full bg-[#C9A96E]/50" />
            <div className="w-16 h-px bg-[#C9A96E]/30" />
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#C9A96E]/15">
          {services.map((s) => (
            <div
              key={s.number}
              className="bg-[#F5F0E8] p-10 group hover:bg-[#FAF7F2] transition-colors duration-500"
            >
              <p
                className="text-[#C9A96E]/40 text-xs tracking-[0.2em] mb-6"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
              >
                {s.number}
              </p>
              <h3
                className="text-[#1C1C1E] text-2xl font-light mb-5 group-hover:text-[#C9A96E] transition-colors duration-300"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {s.title}
              </h3>
              <p
                className="text-[#1C1C1E]/55 text-sm leading-[1.9] mb-6"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
              >
                {s.description}
              </p>
              <div className="w-8 h-px bg-[#C9A96E]/30 mb-4" />
              <p
                className="text-[#8B7355] text-[9px] tracking-[0.25em] uppercase"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
              >
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
