const services = [
  {
    title: "Hair Braiding",
    description:
      "From classic box braids to intricate knotless styles. We handle all lengths and textures with care and precision.",
    tags: ["Box Braids", "Knotless", "Cornrows"],
    accent: "from-stone-50 to-amber-50/30",
  },
  {
    title: "Wig Installation",
    description:
      "Natural-looking wig installations that last. Frontal, closure, and 360° wigs perfected for seamless wear.",
    tags: ["Frontals", "Closures", "360° Wigs"],
    accent: "from-stone-50 to-rose-50/30",
  },
  {
    title: "Nails & Manicure",
    description:
      "Gel, acrylic, nail art, and classic manicures. Your hands will leave a lasting impression.",
    tags: ["Gel Nails", "Acrylic", "Nail Art"],
    accent: "from-stone-50 to-pink-50/30",
  },
  {
    title: "Makeup Services",
    description:
      "Flawless glamour for events, photo shoots, or everyday elegance. We enhance your natural beauty effortlessly.",
    tags: ["Bridal", "Editorial", "Everyday"],
    accent: "from-stone-50 to-amber-50/30",
  },
  {
    title: "Hair Treatment",
    description:
      "Deep conditioning, protein treatments, and scalp therapy to keep your hair healthy and thriving.",
    tags: ["Deep Conditioning", "Protein", "Scalp Care"],
    accent: "from-stone-50 to-sky-50/30",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-gradient-to-b from-white to-stone-50/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header - refined */}
        <div className="text-center mb-16 reveal">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 justify-center">
              <div className="w-8 h-px bg-gradient-to-r from-transparent to-rose-300" />
              <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-stone-400">
                What We Offer
              </span>
              <div className="w-8 h-px bg-gradient-to-l from-transparent to-rose-300" />
            </div>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-stone-800 mb-4 leading-tight">
            <span className="section-title-underline inline-block pb-2">
              Our Services
            </span>
          </h2>
          <p className="text-base font-light text-stone-500 max-w-md mx-auto leading-relaxed">
            Everything you need to look and feel your absolute best — all in one place.
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${service.accent} border border-stone-100 hover:border-rose-200 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg reveal reveal-delay-${Math.min(i + 1, 5)}`}
            >
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
                <div className="absolute top-0 right-0 w-0 h-0 border-t-[80px] border-r-[80px] border-t-transparent border-r-rose-400" />
              </div>

              <div className="p-6 sm:p-7">
                {/* Elegant number indicator instead of emoji */}
                <div className="flex items-center justify-between mb-5">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-rose-500 to-amber-500 blur-md opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
                    <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center shadow-sm">
                      <span className="text-white text-sm font-serif font-semibold">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                  <div className="w-8 h-px bg-gradient-to-r from-rose-300 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <h3 className="font-serif text-xl font-medium text-stone-800 mb-3 group-hover:text-rose-700 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm font-light text-stone-500 leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Tags - refined */}
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-light tracking-wide text-stone-500 bg-white/60 backdrop-blur-sm border border-stone-200/50 px-3 py-1 rounded-full hover:border-rose-300 hover:text-rose-600 transition-all duration-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* CTA card - refined */}
          <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-stone-800 to-stone-900 border border-stone-700 hover:border-rose-500/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl flex flex-col items-center justify-center text-center p-8 reveal reveal-delay-5">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 5 L22 15 L32 17 L22 19 L20 29 L18 19 L8 17 L18 15 Z' fill='%23ffffff' /%3E%3C/svg%3E")`,
              backgroundSize: "24px 24px",
            }} />

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-500">
                <svg className="w-5 h-5 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <p className="text-stone-400 text-sm font-light mb-2">Not sure what you need?</p>
              <h3 className="font-serif text-xl font-light text-white mb-5">
                Let's chat on WhatsApp
              </h3>
              <a
                href="https://wa.me/233545065289?text=Hi%2C%20I'd%20like%20to%20know%20more%20about%20GlowUp%20Beauty%20Studio%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium bg-white/10 backdrop-blur-sm text-white border border-white/20 px-5 py-2.5 rounded-full hover:bg-white hover:text-stone-900 transition-all duration-300 group-hover:border-white/40"
              >
                Message us
                <span className="group-hover:translate-x-0.5 transition-transform duration-200">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}