// HeroSection.tsx
"use client";

import WhatsAppButton from "./WhatsAppButton";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Refined gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#fefaf7] via-white to-[#fdf0f3]" />

      {/* Elegant abstract shapes - organic & feminine */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full bg-gradient-to-bl from-rose-100/30 via-amber-100/10 to-transparent blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-rose-50/40 via-pink-50/20 to-transparent blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-amber-50/20 to-rose-100/20 blur-3xl" />

      {/* Delicate botanical line art overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 15 L42 28 L55 30 L42 32 L40 45 L38 32 L25 30 L38 28 Z' fill='none' stroke='%23be123c' stroke-width='0.5' /%3E%3Cpath d='M20 60 Q30 50 40 60 Q50 70 60 60' fill='none' stroke='%23be123c' stroke-width='0.3' /%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Subtle light rays from center */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        background: "radial-gradient(circle at 50% 40%, rgba(244,63,94,0.1) 0%, transparent 70%)"
      }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Unique floating availability indicator - animated circular element */}
        <div className="relative inline-block mb-8 group">
          <div className="absolute -top-6 -right-8 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <svg className="w-full h-full text-rose-300/30" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L15 8.5L22 9.5L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.5L9 8.5L12 2Z" />
            </svg>
          </div>
          
          {/* Hand-drawn style circle accent */}
          <div className="relative">
            <svg 
              className="w-16 h-16 mx-auto" 
              viewBox="0 0 100 100"
              style={{
                animation: 'spin-slow 12s linear infinite'
              }}
            >
              <circle 
                cx="50" 
                cy="50" 
                r="42" 
                fill="none" 
                stroke="url(#circleGrad)" 
                strokeWidth="0.8"
                strokeDasharray="4 6"
              />
              <defs>
                <linearGradient id="circleGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#c9a96e" stopOpacity="0.6" />
                </linearGradient>
              </defs>
            </svg>
            
            {/* Small elegant text inside */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-[9px] tracking-[0.3em] text-stone-400 font-light uppercase">Now</div>
                <div className="text-[10px] tracking-[0.15em] text-rose-500 font-medium uppercase mt-0.5">Open</div>
              </div>
            </div>
          </div>
          
          {/* Delicate line extending */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-px h-6 bg-gradient-to-b from-rose-300/50 to-transparent" />
        </div>

        {/* Luxurious headline with refined typography */}
        <div className="space-y-3 mb-6">
          <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-tight text-stone-800">
            GlowUp
          </h1>
          <div className="relative inline-block">
            <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent" />
            <span className="relative font-serif text-3xl sm:text-4xl md:text-5xl italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-amber-500 to-rose-500 px-4">
              Beauty Studio
            </span>
          </div>
        </div>

        {/* Elegant divider */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-rose-300" />
          <div className="w-1.5 h-1.5 rounded-full bg-rose-400" />
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-rose-300" />
        </div>

        {/* Sophisticated tagline */}
        <p className="text-base sm:text-lg md:text-xl font-light text-stone-500 max-w-2xl mx-auto mb-12 leading-relaxed tracking-wide">
          Where timeless elegance meets contemporary artistry — 
          <span className="block text-stone-600 font-medium mt-2">your journey to radiant beauty begins here.</span>
        </p>

        {/* Primary CTA section */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          <WhatsAppButton size="lg" label="Secure Your Experience →" />
          <a
            href="#services"
            className="group inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-rose-600 transition-all duration-300"
          >
            <span className="border-b border-stone-300 group-hover:border-rose-400 pb-0.5 transition-colors">
              Discover Our Signature Services
            </span>
            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
          </a>
        </div>

        {/* Elegant trust indicators - minimal and refined */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 pt-8 border-t border-rose-100/50 max-w-2xl mx-auto">
          {[
            { metric: "500+", label: "Happy Clients" },
            { metric: "5-Star", label: "Rated Excellence" },
            { metric: "Same-Day", label: "Bookings Available" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="font-serif text-xl font-semibold text-rose-600">{item.metric}</div>
              <div className="text-[11px] tracking-wider text-stone-400 uppercase">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Elegant wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 24C240 48 720 0 1440 24V48H0V24Z"
            fill="url(#waveGradient)"
            fillOpacity="0.4"
          />
          <defs>
            <linearGradient id="waveGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fdf0f3" stopOpacity="0" />
              <stop offset="30%" stopColor="#fdf0f3" stopOpacity="0.6" />
              <stop offset="70%" stopColor="#fdf0f3" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#fdf0f3" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Add animation to global CSS or use inline style tag at component level */}
      <style>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </section>
  );
}