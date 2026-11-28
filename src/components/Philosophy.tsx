import type { Content } from "@/content/types";

export default function Philosophy({ t }: { t: Content }) {
  const p = t.philosophy;
  return (
    <section id="philosophy" className="py-32 px-6 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        {/* Editorial image block (placeholder until real photographs arrive) */}
        <div className="relative">
          <div
            className="relative w-full aspect-[3/4]"
            style={{
              background: `
                radial-gradient(ellipse at 40% 70%, rgba(212,165,165,0.28) 0%, transparent 55%),
                linear-gradient(135deg, #1C1C1E 0%, #2d2416 60%, #1a1510 100%)
              `,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-light.png"
              alt=""
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 opacity-80"
            />
            <div className="absolute inset-0 flex items-end p-8">
              <div>
                <div className="w-8 h-px bg-[#C9A96E]/60 mb-3" />
                <p className="f-label text-[#C9A96E]/70 text-[9px] tracking-[0.3em] uppercase">{p.caption}</p>
              </div>
            </div>
          </div>

          {/* Accent card — offset bottom corner */}
          <div
            className="absolute -bottom-10 -end-8 w-2/5 aspect-square hidden md:block"
            style={{
              background: `
                radial-gradient(ellipse at 60% 30%, rgba(212,165,165,0.3) 0%, transparent 60%),
                linear-gradient(135deg, #2a1f20 0%, #1C1C1E 100%)
              `,
            }}
          />

          {/* Gold accent line */}
          <div className="absolute -start-6 top-1/4 bottom-1/4 w-px bg-[#C9A96E]/30" />
        </div>

        {/* Text */}
        <div className="md:ps-10">
          <p className="f-label text-[#C9A96E] text-[9px] tracking-[0.4em] uppercase mb-8">{p.eyebrow}</p>

          <h2 className="f-display text-[#1C1C1E] text-4xl md:text-5xl leading-[1.2] mb-8 font-light">
            {p.line1}
            <br />
            <em className="italic">{p.line2}</em>
          </h2>

          <div className="w-12 h-px bg-[#C9A96E]/40 mb-8" />

          <p className="f-body text-[#1C1C1E]/60 text-sm leading-[2] mb-6">{p.p1}</p>
          <p className="f-body text-[#1C1C1E]/60 text-sm leading-[2] mb-10">{p.p2}</p>

          <div className="flex items-start gap-6">
            {p.values.map((v, i) => (
              <div key={v.title} className="flex items-start gap-6">
                {i > 0 && <div className="w-px h-12 bg-[#C9A96E]/20" />}
                <div className="text-center">
                  <p className="f-display text-2xl text-[#C9A96E] font-light italic">{v.title}</p>
                  <p className="f-label text-[9px] tracking-[0.2em] text-[#1C1C1E]/40 uppercase mt-1">{v.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
