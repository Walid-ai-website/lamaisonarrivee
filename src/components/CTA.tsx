export default function CTA() {
  return (
    <section id="contact" className="py-32 px-6 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-start">
        {/* Left — text */}
        <div>
          <p
            className="text-[#C9A96E] text-[9px] tracking-[0.4em] uppercase mb-6"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
          >
            Begin Your Story
          </p>
          <h2
            className="text-[#1C1C1E] text-4xl md:text-5xl font-light leading-[1.1] mb-8"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Every great celebration
            <br />
            begins with a{" "}
            <em style={{ fontStyle: "italic", color: "#C9A96E" }}>conversation</em>
          </h2>
          <p
            className="text-[#1C1C1E]/55 text-sm leading-[2] mb-10"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            We work with a small number of clients each year to ensure that every project
            receives our complete attention. We invite you to introduce yourself.
          </p>

          {/* Contact details */}
          <div className="space-y-5">
            {[
              { label: "Atelier Monaco", value: "+377 97 98 00 00" },
              { label: "Atelier Paris", value: "+33 1 42 00 00 00" },
              { label: "Email", value: "bonjour@lamaisonarrivee.com" },
            ].map((item) => (
              <div key={item.label}>
                <p
                  className="text-[9px] tracking-[0.3em] text-[#C9A96E]/70 uppercase mb-1"
                  style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
                >
                  {item.label}
                </p>
                <p
                  className="text-[#1C1C1E]/70 text-sm"
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-5">
            {["First Name", "Last Name"].map((field) => (
              <div key={field}>
                <label
                  className="block text-[9px] tracking-[0.25em] text-[#1C1C1E]/40 uppercase mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
                >
                  {field}
                </label>
                <input
                  type="text"
                  className="w-full border-b border-[#C9A96E]/30 bg-transparent py-3 text-sm text-[#1C1C1E] placeholder:text-[#1C1C1E]/25 focus:outline-none focus:border-[#C9A96E] transition-colors duration-300"
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                  placeholder={field}
                />
              </div>
            ))}
          </div>

          {[
            { label: "Email Address", type: "email", placeholder: "your@email.com" },
            { label: "Event Date", type: "text", placeholder: "Approximate date or season" },
          ].map((field) => (
            <div key={field.label}>
              <label
                className="block text-[9px] tracking-[0.25em] text-[#1C1C1E]/40 uppercase mb-2"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
              >
                {field.label}
              </label>
              <input
                type={field.type}
                className="w-full border-b border-[#C9A96E]/30 bg-transparent py-3 text-sm text-[#1C1C1E] placeholder:text-[#1C1C1E]/25 focus:outline-none focus:border-[#C9A96E] transition-colors duration-300"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                placeholder={field.placeholder}
              />
            </div>
          ))}

          <div>
            <label
              className="block text-[9px] tracking-[0.25em] text-[#1C1C1E]/40 uppercase mb-2"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
            >
              Vision & Notes
            </label>
            <textarea
              rows={4}
              className="w-full border-b border-[#C9A96E]/30 bg-transparent py-3 text-sm text-[#1C1C1E] placeholder:text-[#1C1C1E]/25 focus:outline-none focus:border-[#C9A96E] transition-colors duration-300 resize-none"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
              placeholder="Tell us about your vision, your venue, your inspiration..."
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full border border-[#1C1C1E] text-[#1C1C1E] py-4 text-[10px] tracking-[0.3em] uppercase hover:bg-[#1C1C1E] hover:text-[#FAF7F2] transition-all duration-500"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
            >
              Send Introduction
            </button>
          </div>

          <p
            className="text-center text-[#1C1C1E]/30 text-[9px] tracking-[0.2em]"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            We respond to every enquiry within 48 hours.
          </p>
        </form>
      </div>
    </section>
  );
}
