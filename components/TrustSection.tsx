const trustPoints = [
  {
    title: "Fast & Professional Service",
    description:
      "We respect your time. Our team works efficiently to deliver top-quality results without unnecessary delays.",
    color: "from-amber-500/20 to-amber-600/10",
    border: "group-hover:border-amber-200",
  },
  {
    title: "Experienced Stylists",
    description:
      "Our team brings years of hands-on experience with diverse hair textures, styles, and beauty techniques.",
    color: "from-violet-500/20 to-violet-600/10",
    border: "group-hover:border-violet-200",
  },
  {
    title: "Clean & Comfortable Environment",
    description:
      "Walk into a space that feels like a sanctuary — spotless, welcoming, and designed for relaxation.",
    color: "from-sky-500/20 to-sky-600/10",
    border: "group-hover:border-sky-200",
  },
  {
    title: "Easy WhatsApp Booking",
    description:
      "No apps to download. No accounts to create. Just send us a message and you're booked — that simple.",
    color: "from-emerald-500/20 to-emerald-600/10",
    border: "group-hover:border-emerald-200",
  },
];

export default function TrustSection() {
  return (
    <section id="trust" className="py-24 sm:py-32 bg-gradient-to-b from-stone-50/30 to-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section header - refined */}
        <div className="text-center mb-16 reveal">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 justify-center">
              <div className="w-8 h-px bg-gradient-to-r from-transparent to-rose-300" />
              <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-stone-400">
                Why Clients Love Us
              </span>
              <div className="w-8 h-px bg-gradient-to-l from-transparent to-rose-300" />
            </div>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-stone-800 mb-4 leading-tight">
            <span className="section-title-underline inline-block pb-2">
              You're in Good Hands
            </span>
          </h2>
          <p className="text-base font-light text-stone-500 max-w-md mx-auto leading-relaxed">
            Here's what sets GlowUp Beauty Studio apart.
          </p>
        </div>

        {/* Trust grid - elegant cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trustPoints.map((point, i) => (
            <div
              key={point.title}
              className={`group relative overflow-hidden rounded-xl bg-white border border-stone-100 hover:shadow-md transition-all duration-300 reveal reveal-delay-${i + 1} ${point.border}`}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${point.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative flex gap-5 p-6">
                {/* Elegant icon container - no emojis */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-stone-200 to-stone-100 blur-sm opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
                    <div className={`relative w-11 h-11 rounded-xl bg-gradient-to-br ${point.color.replace('/20', '/100').replace('/10', '/80')} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      {i === 0 && (
                        <svg className="w-5 h-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      )}
                      {i === 1 && (
                        <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      )}
                      {i === 2 && (
                        <svg className="w-5 h-5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                      )}
                      {i === 3 && (
                        <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="font-serif text-lg font-medium text-stone-800 mb-2 group-hover:text-stone-900 transition-colors duration-300">
                    {point.title}
                  </h3>
                  <p className="text-sm font-light text-stone-500 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quote - refined */}
        <div className="mt-16 reveal">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-stone-800 to-stone-900 p-8 sm:p-10 text-center shadow-xl">
            {/* Decorative pattern overlay */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 15 L32 28 L45 30 L32 32 L30 45 L28 32 L15 30 L28 28 Z' fill='%23ffffff' /%3E%3C/svg%3E")`,
              backgroundSize: "30px 30px",
            }} />
            
            {/* Decorative quotes */}
            <div className="absolute top-6 left-6 opacity-10">
              <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <div className="absolute bottom-6 right-6 opacity-10 transform rotate-180">
              <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            
            <blockquote className="relative z-10 font-serif text-xl sm:text-2xl font-light italic text-stone-100 leading-relaxed max-w-2xl mx-auto">
              "We don't just do hair and nails — we help you feel confident, seen, and beautiful."
            </blockquote>
            <p className="relative z-10 mt-4 text-xs tracking-[0.2em] uppercase text-stone-400 font-medium">
              — GlowUp Beauty Studio
            </p>
            
            {/* Decorative line */}
            <div className="relative z-10 mt-6 flex justify-center gap-1">
              <div className="w-8 h-px bg-rose-500/50" />
              <div className="w-2 h-2 rounded-full bg-rose-500/30" />
              <div className="w-8 h-px bg-rose-500/50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}