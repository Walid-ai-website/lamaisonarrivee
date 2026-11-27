export default function Testimonial() {
  return (
    <section className="py-28 px-6 bg-[#1C1C1E] relative overflow-hidden">
      {/* Gold accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/30 to-transparent" />

      {/* Ambient glow */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, rgba(201,169,110,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Quote mark */}
        <div
          className="text-[#C9A96E]/20 text-[120px] leading-none mb-0 -mt-6"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          &ldquo;
        </div>

        <blockquote
          className="text-white text-2xl md:text-3xl lg:text-4xl font-light leading-[1.5] -mt-8 mb-10"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}
        >
          There are planners, and then there is La Maison Arrivée. They did not organise our wedding.
          They translated it into something neither of us had the words to describe.
        </blockquote>

        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-12 h-px bg-[#C9A96E]/30" />
        </div>

        <p
          className="text-[#C9A96E] text-[10px] tracking-[0.3em] uppercase"
          style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
        >
          Isabelle & Thomas Moreau
        </p>
        <p
          className="text-white/30 text-[9px] tracking-[0.2em] uppercase mt-1"
          style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
        >
          Villa Ephrussi de Rothschild · Cap Ferrat, 2024
        </p>

        {/* More testimonials — dots nav */}
        <div className="flex items-center justify-center gap-2 mt-12">
          <div className="w-4 h-px bg-[#C9A96E]" />
          <div className="w-1.5 h-px bg-[#C9A96E]/30" />
          <div className="w-1.5 h-px bg-[#C9A96E]/30" />
        </div>
      </div>
    </section>
  );
}
