import type { Content } from "@/content/types";

// The brand's promise, set in the old testimonial slot. No client quotes until there are real ones.
export default function Testimonial({ t }: { t: Content }) {
  return (
    <section className="py-28 px-6 bg-[#1C1C1E] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/30 to-transparent" />
      <div
        className="absolute inset-0 opacity-30"
        style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(201,169,110,0.08) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="font-cormorant text-[#C9A96E]/20 text-[120px] leading-none -mt-6">&ldquo;</div>

        <blockquote className="f-display text-white text-2xl md:text-3xl lg:text-4xl font-light italic leading-[1.6] -mt-8 mb-10">
          {t.promise.quote}
        </blockquote>

        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-12 h-px bg-[#C9A96E]/30" />
        </div>

        <p className="f-label text-[#C9A96E] text-[10px] tracking-[0.3em] uppercase">{t.promise.by}</p>
        <p className="f-label text-white/30 text-[9px] tracking-[0.2em] uppercase mt-1">{t.promise.place}</p>
      </div>
    </section>
  );
}
