import type { Content } from "@/content/types";

export default function Services({ t }: { t: Content }) {
  return (
    <section id="services" className="py-32 px-6 bg-[#F5F0E8]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="f-label text-[#C9A96E] text-[9px] tracking-[0.4em] uppercase mb-5">{t.services.eyebrow}</p>
          <h2 className="f-display text-[#1C1C1E] text-4xl md:text-5xl font-light">{t.services.title}</h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="w-16 h-px bg-[#C9A96E]/30" />
            <div className="w-1 h-1 rounded-full bg-[#C9A96E]/50" />
            <div className="w-16 h-px bg-[#C9A96E]/30" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#C9A96E]/15">
          {t.services.items.map((s, i) => (
            <div key={s.title} className="bg-[#F5F0E8] p-10 group hover:bg-[#FAF7F2] transition-colors duration-500">
              <p className="font-montserrat text-[#C9A96E]/40 text-xs tracking-[0.2em] mb-6" style={{ fontWeight: 200 }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="f-display text-[#1C1C1E] text-2xl font-light mb-5 group-hover:text-[#C9A96E] transition-colors duration-300">
                {s.title}
              </h3>
              <p className="f-body text-[#1C1C1E]/55 text-sm leading-[1.9] mb-6">{s.description}</p>
              <div className="w-8 h-px bg-[#C9A96E]/30 mb-4" />
              <p className="f-label text-[#8B7355] text-[9px] tracking-[0.25em] uppercase">{s.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
