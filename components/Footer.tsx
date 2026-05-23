export default function Footer() {
  const year = new Date().getFullYear();

  const quickLinks = [
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#pricing" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "About", href: "#trust" },
  ];

  const serviceLinks = [
    { label: "Hair Styling", href: "#services" },
    { label: "Nail Care", href: "#services" },
    { label: "Bridal Packages", href: "#services" },
    { label: "Special Occasions", href: "#services" },
  ];

  return (
    <footer className="relative bg-stone-900 text-stone-300 pt-16 pb-8 overflow-hidden">
      {/* Elegant top gradient border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rose-500/30 to-transparent" />
      
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 15 L32 28 L45 30 L32 32 L30 45 L28 32 L15 30 L28 28 Z' fill='none' stroke='%23ffffff' stroke-width='0.5' /%3E%3C/svg%3E")`,
        backgroundSize: "40px 40px",
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column - Elegant & Sophisticated */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-rose-400 to-amber-500 blur-sm opacity-60" />
                <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center">
                  <span className="text-white text-sm font-serif font-semibold tracking-wide">
                    G
                  </span>
                </div>
              </div>
              <span className="font-serif text-xl font-light tracking-wide text-white">
                GlowUp
                <span className="text-rose-400">.</span>
              </span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed max-w-xs font-light">
              Where timeless elegance meets contemporary artistry. Experience luxury beauty redefined.
            </p>
            {/* Social/Trust indicators */}
            <div className="flex items-center gap-4 pt-2">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-6 h-6 rounded-full bg-stone-700 border border-stone-600" />
                ))}
              </div>
              <span className="text-xs text-stone-500">1,000+ happy clients</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-[11px] font-medium tracking-[0.2em] uppercase text-stone-400 mb-5">
              Explore
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-stone-400 hover:text-rose-400 transition-colors duration-200 font-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-[11px] font-medium tracking-[0.2em] uppercase text-stone-400 mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-stone-400 hover:text-rose-400 transition-colors duration-200 font-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours Column */}
          <div>
            <h4 className="text-[11px] font-medium tracking-[0.2em] uppercase text-stone-400 mb-5">
              Connect
            </h4>
            <div className="space-y-4">
              <a
                href="https://wa.me/233545065289?text=Hi%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20GlowUp%20Beauty%20Studio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm text-stone-400 hover:text-emerald-400 transition-colors duration-200 group"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span className="group-hover:underline underline-offset-2">WhatsApp</span>
              </a>
              
              <div className="space-y-2">
                <p className="text-stone-500 text-xs font-light tracking-wide">
                  <span className="block text-stone-400 text-[10px] tracking-wider uppercase mb-1">Hours</span>
                  Monday – Saturday: 8am – 7pm<br />
                  Sunday: 10am – 5pm
                </p>
              </div>

              {/* Location hint */}
              <p className="text-stone-600 text-[11px] font-light italic">
                By appointment only
              </p>
            </div>
          </div>
        </div>

        {/* Elegant divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-stone-800/50" />
          </div>
          <div className="relative flex justify-center">
            <div className="px-4 bg-stone-900">
              <div className="w-1 h-1 rounded-full bg-rose-500/30" />
            </div>
          </div>
        </div>

        {/* Bottom Bar - Refined */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-[11px] text-stone-500 tracking-wide font-light">
            © {year} GlowUp Beauty Studio. All rights reserved.
          </p>
          
          {/* Legal links */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-[11px] text-stone-500 hover:text-stone-400 transition-colors font-light tracking-wide">
              Privacy Policy
            </a>
            <div className="w-px h-3 bg-stone-700" />
            <a href="#" className="text-[11px] text-stone-500 hover:text-stone-400 transition-colors font-light tracking-wide">
              Terms of Service
            </a>
            <div className="w-px h-3 bg-stone-700" />
            <a href="#" className="text-[11px] text-stone-500 hover:text-stone-400 transition-colors font-light tracking-wide">
              Cookie Policy
            </a>
          </div>

          {/* Elegant back to top */}
          <a 
            href="#" 
            className="group flex items-center gap-1.5 text-[11px] text-stone-500 hover:text-rose-400 transition-colors font-light tracking-wide"
          >
            Back to top
            <span className="group-hover:-translate-y-0.5 transition-transform duration-200">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}