const steps = [
  {
    number: "01",
    title: "Start Your Journey",
    description:
      "Tap any booking button on this page to open WhatsApp with a pre‑filled message — no typing required, just instant connection.",
  },
  {
    number: "02",
    title: "Share Your Vision",
    description:
      "Tell us your preferred service, desired style, and ideal date. Feel free to share inspiration photos for your perfect look.",
  },
  {
    number: "03",
    title: "Confirm & Relax",
    description:
      "We'll confirm your appointment, send thoughtful reminders, and prepare everything for your arrival.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-gradient-to-b from-white to-stone-50/30">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section header - refined */}
        <div className="text-center mb-16 reveal">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 justify-center">
              <div className="w-8 h-px bg-gradient-to-r from-transparent to-rose-300" />
              <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-stone-400">
                Simple Process
              </span>
              <div className="w-8 h-px bg-gradient-to-l from-transparent to-rose-300" />
            </div>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-stone-800 mb-4 leading-tight">
            <span className="section-title-underline inline-block pb-2">
              How It Works
            </span>
          </h2>
          <p className="text-base font-light text-stone-500 max-w-md mx-auto leading-relaxed">
            From first click to confirmation — your transformation begins in minutes.
          </p>
        </div>

        {/* Steps grid - elegant layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative">
          {/* Connector line - more elegant */}
          <div className="hidden md:block absolute top-20 left-[calc(16.66%+2rem)] right-[calc(16.66%+2rem)]">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-dashed border-rose-200" />
              </div>
              <div className="relative flex justify-between">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-300" />
                <div className="w-1.5 h-1.5 rounded-full bg-rose-300" />
              </div>
            </div>
          </div>

          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`group relative reveal reveal-delay-${i + 1}`}
            >
              <div className="relative bg-white rounded-2xl p-8 text-center border border-stone-100 shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1">
                {/* Step number - elegant floating badge */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-gradient-to-r from-stone-800 to-stone-700 text-white text-xs font-medium tracking-wider px-4 py-1.5 rounded-full shadow-sm">
                    {step.number}
                  </div>
                </div>

                {/* Decorative icon circle - no emojis */}
                <div className="relative w-16 h-16 mx-auto mb-5 mt-2">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-rose-50 to-amber-50 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-rose-100/50 to-amber-100/50 group-hover:opacity-0 transition-opacity duration-500" />
                  <div className="relative h-full flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center shadow-sm">
                      <span className="text-white text-sm font-serif font-semibold">
                        {step.number}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-serif text-xl font-medium text-stone-800 mb-3">
                  {step.title}
                </h3>
                <p className="text-sm font-light text-stone-500 leading-relaxed">
                  {step.description}
                </p>

                {/* Decorative bottom line */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* Time callout - refined */}
        <div className="mt-16 reveal text-center">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-stone-100 rounded-full px-6 py-3 shadow-sm">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-rose-400 animate-ping opacity-20" />
              <div className="relative w-2 h-2 rounded-full bg-rose-500" />
            </div>
            <span className="text-xs font-light tracking-wide text-stone-600">
              Average booking time: <span className="font-medium text-stone-800">under 2 minutes</span>
            </span>
            <div className="w-px h-4 bg-stone-200" />
            <span className="text-xs font-light text-stone-500">
              No forms. No hassle.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}