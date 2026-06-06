'use client';

import { quickLinks } from '@/lib/mockData';

export default function QuickAccessBar() {
  return (
    <section className="py-6 bg-gradient-to-r from-gs-red-deep via-gs-red to-gs-red-deep border-y border-gs-gold/20 relative overflow-hidden" aria-label="Hızlı Erişim">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.1)_10px,rgba(255,255,255,0.1)_11px)]" aria-hidden="true" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gs-gold/60 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gs-gold/30 to-transparent" />

      <div className="gs-container">
        {/* Desktop */}
        <div className="hidden sm:flex items-center justify-around gap-2">
          {quickLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="group flex flex-col items-center gap-1.5 px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-200"
              aria-label={link.label}
            >
              <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                {link.icon}
              </span>
              <span className="text-white font-semibold text-sm font-heading tracking-wide group-hover:text-gs-gold transition-colors">
                {link.label}
              </span>
              <span className="text-white/50 text-xs">{link.sublabel}</span>
            </a>
          ))}
        </div>

        {/* Mobile swipe */}
        <div className="sm:hidden swipe-scroll flex gap-3 pb-1">
          {quickLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="flex-shrink-0 flex flex-col items-center gap-1.5 px-5 py-3 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 transition-all duration-200 min-w-[80px]"
              aria-label={link.label}
            >
              <span className="text-xl">{link.icon}</span>
              <span className="text-white font-semibold text-xs font-heading whitespace-nowrap">{link.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
