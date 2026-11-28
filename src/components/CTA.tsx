import type { Content } from "@/content/types";

const inputClass =
  "f-body w-full border-b border-[#C9A96E]/30 bg-transparent py-3 text-sm text-[#1C1C1E] placeholder:text-[#1C1C1E]/25 focus:outline-none focus:border-[#C9A96E] transition-colors duration-300";
const labelClass = "f-label block text-[9px] tracking-[0.25em] text-[#1C1C1E]/40 uppercase mb-2";

export default function CTA({ t }: { t: Content }) {
  const c = t.contact;
  // Phone numbers and emails read left-to-right even on the Arabic page.
  const ltrField = t.lang === "ar" ? "text-right" : "";

  return (
    <section id="contact" className="py-32 px-6 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-start">
        <div>
          <p className="f-label text-[#C9A96E] text-[9px] tracking-[0.4em] uppercase mb-6">{c.eyebrow}</p>
          <h2 className="f-display text-[#1C1C1E] text-4xl md:text-5xl font-light leading-[1.2] mb-8">
            {c.line1}
            <br />
            {c.line2}
            <em className="italic text-[#C9A96E]">{c.em}</em>
          </h2>
          <p className="f-body text-[#1C1C1E]/55 text-sm leading-[2] mb-10">{c.intro}</p>

          <div className="space-y-5">
            {c.details.map((item) => (
              <div key={item.label}>
                <p className="f-label text-[9px] tracking-[0.3em] text-[#C9A96E]/70 uppercase mb-1">{item.label}</p>
                <p className="font-jost text-[#1C1C1E]/70 text-sm">
                  <span dir="ltr">{item.value}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* NOTE: the form does not send anywhere yet; it needs a backend or form service. */}
        <form className="space-y-6">
          <div className="grid grid-cols-2 gap-5">
            {[c.firstName, c.lastName].map((field) => (
              <div key={field}>
                <label className={labelClass}>{field}</label>
                <input type="text" className={inputClass} placeholder={field} />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>{c.phone}</label>
              <input type="tel" dir="ltr" className={`${inputClass} ${ltrField}`} placeholder={c.phonePlaceholder} />
            </div>
            <div>
              <label className={labelClass}>{c.email}</label>
              <input type="email" dir="ltr" className={`${inputClass} ${ltrField}`} placeholder="your@email.com" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>{c.date}</label>
              <input type="text" className={inputClass} placeholder={c.datePlaceholder} />
            </div>
            <div>
              <label className={labelClass}>{c.occasion}</label>
              <input type="text" className={inputClass} placeholder={c.occasionPlaceholder} />
            </div>
          </div>

          <div>
            <label className={labelClass}>{c.notes}</label>
            <textarea rows={4} className={`${inputClass} resize-none`} placeholder={c.notesPlaceholder} />
          </div>

          <div className="pt-2">
            <button
              type="button"
              className="f-label w-full border border-[#1C1C1E] text-[#1C1C1E] py-4 text-[10px] tracking-[0.3em] uppercase hover:bg-[#1C1C1E] hover:text-[#FAF7F2] transition-all duration-500"
            >
              {c.submit}
            </button>
          </div>

          <p className="f-body text-center text-[#1C1C1E]/30 text-[9px] tracking-[0.2em]">{c.reply}</p>
        </form>
      </div>
    </section>
  );
}
