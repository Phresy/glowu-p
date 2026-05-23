import WhatsAppButton from "./WhatsAppButton";

const pricing = [
  {
    service: "Hair Braiding",
    price: "from GH₵80",
    note: "Varies by length & style",
  },
  {
    service: "Wig Installation",
    price: "from GH₵100",
    note: "Frontal, closure & 360°",
  },
  {
    service: "Nails & Manicure",
    price: "from GH₵50",
    note: "Gel, acrylic & nail art",
  },
  {
    service: "Makeup Services",
    price: "from GH₵120",
    note: "Bridal & editorial rates differ",
  },
  {
    service: "Hair Treatment",
    price: "from GH₵60",
    note: "Deep conditioning & more",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 sm:py-32 bg-gradient-to-b from-rose-50/30 to-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Section header - refined */}
        <div className="text-center mb-16 reveal">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 justify-center">
              <div className="w-8 h-px bg-gradient-to-r from-transparent to-rose-300" />
              <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-stone-400">
                Transparent Pricing
              </span>
              <div className="w-8 h-px bg-gradient-to-l from-transparent to-rose-300" />
            </div>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-stone-800 mb-4 leading-tight">
            <span className="section-title-underline inline-block pb-2">
              Simple Pricing
            </span>
          </h2>
          <p className="text-base font-light text-stone-500 max-w-md mx-auto leading-relaxed">
            Honest, transparent rates. Message us for a personalized quote.
          </p>
        </div>

        {/* Pricing list - elegant cards */}
        <div className="flex flex-col gap-4 mb-10">
          {pricing.map((item, i) => (
            <div
              key={item.service}
              className={`group relative overflow-hidden rounded-xl bg-white border border-stone-100 hover:border-rose-200 transition-all duration-300 hover:shadow-md reveal reveal-delay-${Math.min(i + 1, 5)}`}
            >
              {/* Subtle gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-rose-50/0 via-rose-50/0 to-rose-50/0 group-hover:from-rose-50/20 group-hover:via-rose-50/10 group-hover:to-transparent transition-all duration-500" />
              
              <div className="relative flex items-center justify-between p-5 sm:p-6">
                <div className="flex-1">
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-stone-800 group-hover:text-rose-700 transition-colors duration-300">
                    {item.service}
                  </h3>
                  <p className="text-xs font-light text-stone-400 mt-1">
                    {item.note}
                  </p>
                </div>
                <div className="text-right flex-shrink-0 ml-6">
                  <span className="font-serif text-xl sm:text-2xl font-light text-rose-600">
                    {item.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Elegant divider */}
        <div className="relative my-8 reveal">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-rose-100" />
          </div>
          <div className="relative flex justify-center">
            <div className="px-4 bg-transparent">
              <div className="w-2 h-2 rounded-full bg-rose-300/50" />
            </div>
          </div>
        </div>

        {/* Disclaimer + CTA - refined */}
        <div className="reveal text-center space-y-6">
          <p className="text-xs font-light text-stone-400 max-w-lg mx-auto leading-relaxed">
            Starting rates shown above. Final pricing depends on hair length, complexity, and style chosen.
            <span className="block mt-1 text-stone-500">Contact us for an exact, no-obligation quote.</span>
          </p>
          <WhatsAppButton
            size="md"
            label="Request Custom Quote"
            className="mx-auto"
          />
          
          {/* Trust indicator */}
          <div className="pt-4">
            <div className="inline-flex items-center gap-2 text-[11px] text-stone-400">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-3 h-3 text-amber-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <span>Trusted by 500+ clients</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}