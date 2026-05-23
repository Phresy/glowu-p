import WhatsAppButton from "./WhatsAppButton";

export default function CTASection() {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      {/* Rich gradient background - refined */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-800 via-stone-900 to-stone-950" />
      
      {/* Elegant accent gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 via-transparent to-amber-900/10" />

      {/* Decorative blobs - more subtle */}
      <div
        className="blob w-[500px] h-[500px] opacity-10 -top-40 -left-40"
        style={{ background: "radial-gradient(circle, #f43f5e, transparent 70%)" }}
      />
      <div
        className="blob w-[400px] h-[400px] opacity-8 -bottom-32 -right-32"
        style={{ background: "radial-gradient(circle, #c9a96e, transparent 70%)" }}
      />
      <div
        className="blob w-[300px] h-[300px] opacity-6 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ background: "radial-gradient(circle, #fda4b2, transparent 70%)" }}
      />

      {/* Elegant pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 15 L32 28 L45 30 L32 32 L30 45 L28 32 L15 30 L28 28 Z' fill='none' stroke='%23ffffff' stroke-width='0.5' /%3E%3C/svg%3E")`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center reveal">
        {/* Elegant decorative element instead of emoji */}
        <div className="inline-flex items-center justify-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-rose-400/50" />
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-rose-500 blur-md opacity-30 animate-pulse" />
              <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
            </div>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-rose-400/50" />
          </div>
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-5">
          Ready to look
          <span className="block font-serif italic bg-gradient-to-r from-rose-400 via-amber-400 to-rose-400 bg-clip-text text-transparent mt-2">
            absolutely stunning?
          </span>
        </h2>

        <p className="text-stone-300 text-base sm:text-lg mb-12 max-w-lg mx-auto leading-relaxed font-light">
          Your transformation is one message away. Book now and let us bring your vision to life.
        </p>

        {/* CTA Buttons - refined */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a
            href="https://wa.me/233545065289?text=Hi%2C%20I%20want%20to%20book%20an%20appointment%20at%20GlowUp%20Beauty%20Studio"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-rose-500 to-amber-500 text-white font-medium text-base px-8 py-4 rounded-full shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white/90">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Book Your Experience
            <span className="group-hover:translate-x-0.5 transition-transform duration-200">→</span>
          </a>
          <a
            href="#services"
            className="text-stone-400 text-sm font-light hover:text-white transition-colors duration-300 border-b border-stone-600 hover:border-white pb-0.5"
          >
            Browse our services
          </a>
        </div>

        {/* Reassurance - refined */}
        <div className="mt-10 pt-6">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-rose-500/60" />
              <span className="text-xs font-light text-stone-400 tracking-wide">No account needed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-rose-500/60" />
              <span className="text-xs font-light text-stone-400 tracking-wide">Instant confirmation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-rose-500/60" />
              <span className="text-xs font-light text-stone-400 tracking-wide">Free cancellation (24hr notice)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}