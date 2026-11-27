export default function Philosophy() {
  return (
    <section id="philosophy" className="py-32 px-6 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        {/* Left — editorial image block */}
        <div className="relative">
          {/* Primary image */}
          <div
            className="w-full aspect-[3/4] bg-gradient-to-br from-[#2a2219] via-[#1C1C1E] to-[#2a1f15]"
            style={{
              background: `
                radial-gradient(ellipse at 40% 70%, rgba(201,169,110,0.25) 0%, transparent 55%),
                linear-gradient(135deg, #1C1C1E 0%, #2d2416 60%, #1a1510 100%)
              `,
            }}
          >
            {/* Faux editorial photo content */}
            <div className="absolute inset-0 flex items-end p-8">
              <div>
                <div className="w-8 h-px bg-[#C9A96E]/60 mb-3" />
                <p
                  className="text-[#C9A96E]/70 text-[9px] tracking-[0.3em] uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
                >
                  Hôtel de Paris, Monte-Carlo
                </p>
              </div>
            </div>
          </div>

          {/* Accent card — offset bottom right */}
          <div
            className="absolute -bottom-10 -right-8 w-2/5 aspect-square hidden md:block"
            style={{
              background: `
                radial-gradient(ellipse at 60% 30%, rgba(212,165,165,0.3) 0%, transparent 60%),
                linear-gradient(135deg, #2a1f20 0%, #1C1C1E 100%)
              `,
            }}
          />

          {/* Gold accent line */}
          <div className="absolute -left-6 top-1/4 bottom-1/4 w-px bg-[#C9A96E]/30" />
        </div>

        {/* Right — text */}
        <div className="md:pl-10">
          <p
            className="text-[#C9A96E] text-[9px] tracking-[0.4em] uppercase mb-8"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
          >
            Notre Philosophie
          </p>

          <h2
            className="text-[#1C1C1E] text-4xl md:text-5xl leading-[1.1] mb-8 font-light"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            A maison built on
            <br />
            <em style={{ fontStyle: "italic" }}>whispered details</em>
          </h2>

          <div className="w-12 h-px bg-[#C9A96E]/40 mb-8" />

          <p
            className="text-[#1C1C1E]/60 text-sm leading-[2] mb-6"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            La Maison Arrivée was born from a conviction — that the most profound celebrations
            are not decorated, they are composed. As an atelier is to couture, we are to your
            most significant moments.
          </p>

          <p
            className="text-[#1C1C1E]/60 text-sm leading-[2] mb-10"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            From Monaco&apos;s sun-drenched terraces to the intimate salons of Paris&apos;s
            7th arrondissement, we work in silence, in precision, and always in service
            of the story you are about to tell.
          </p>

          <div className="flex items-center gap-6">
            <div className="text-center">
              <p
                className="text-3xl text-[#C9A96E] font-light"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                14
              </p>
              <p
                className="text-[9px] tracking-[0.25em] text-[#1C1C1E]/40 uppercase mt-1"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
              >
                Years
              </p>
            </div>
            <div className="w-px h-10 bg-[#C9A96E]/20" />
            <div className="text-center">
              <p
                className="text-3xl text-[#C9A96E] font-light"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                340
              </p>
              <p
                className="text-[9px] tracking-[0.25em] text-[#1C1C1E]/40 uppercase mt-1"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
              >
                Celebrations
              </p>
            </div>
            <div className="w-px h-10 bg-[#C9A96E]/20" />
            <div className="text-center">
              <p
                className="text-3xl text-[#C9A96E] font-light"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                28
              </p>
              <p
                className="text-[9px] tracking-[0.25em] text-[#1C1C1E]/40 uppercase mt-1"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
              >
                Countries
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
