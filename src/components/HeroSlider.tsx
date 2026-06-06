'use client';

import { useState, useEffect, useCallback } from 'react';
import { heroSlides, featuredHeadlines } from '@/lib/mockData';

// Color placeholders for hero backgrounds
const gradients = [
  'linear-gradient(135deg, #6B1010 0%, #2A0505 40%, #0A0A0A 100%)',
  'linear-gradient(135deg, #4A0A4A 0%, #1A0520 40%, #0A0A0A 100%)',
  'linear-gradient(135deg, #0A1A4A 0%, #050A20 40%, #0A0A0A 100%)',
  'linear-gradient(135deg, #0A4A1A 0%, #051A08 40%, #0A0A0A 100%)',
];

const categoryColors: Record<string, string> = {
  Kulüp: '#E8A000',
  Voleybol: '#1A5A8B',
  Futbol: '#8B1A1A',
  Bilet: '#1A7A4A',
  Basketbol: '#C47000',
};

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const total = heroSlides.length;

  const goTo = useCallback((idx: number) => {
    if (transitioning || idx === current) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrent(idx);
      setTransitioning(false);
    }, 400);
  }, [current, transitioning]);

  const next = useCallback(() => goTo((current + 1) % total), [current, total, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = heroSlides[current];
  const catColor = categoryColors[slide.category] || '#E8A000';

  return (
    <section className="relative" aria-label="Ana Haber Slaytı">
      <div className="relative min-h-[540px] lg:min-h-[640px] overflow-hidden">
        {/* Background */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 overflow-hidden ${transitioning ? 'opacity-0' : 'opacity-100'}`}
          style={{ background: gradients[current] }}
          aria-hidden="true"
        >
          {/* Decorative geometric elements */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-20">
            <div className="absolute top-10 right-10 w-96 h-96 rounded-full border border-white/10" style={{ borderColor: `${catColor}30` }} />
            <div className="absolute top-20 right-20 w-64 h-64 rounded-full border border-white/5" style={{ borderColor: `${catColor}20` }} />
            <div className="absolute bottom-20 right-5 w-48 h-48 rounded-full" style={{ background: `radial-gradient(circle, ${catColor}15, transparent)` }} />
          </div>

          {/* Large G logo watermark */}
          <div className="absolute bottom-0 right-0 w-1/3 h-full flex items-center justify-center opacity-5">
            <span className="font-heading text-[400px] font-bold text-white leading-none">G</span>
          </div>

          {/* Dark overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 gs-container py-12 lg:py-16 h-full">
          <div className="flex flex-col lg:flex-row gap-8 h-full">
            {/* Main slide content */}
            <div className="flex-1 flex flex-col justify-center max-w-2xl">
              {/* Category badge */}
              <div
                className={`badge mb-4 w-fit transition-all duration-500 ${transitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}
                style={{ background: catColor, color: '#000' }}
              >
                {slide.category}
              </div>

              {/* Headline */}
              <h1
                className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 transition-all duration-500 delay-75 ${
                  transitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
                }`}
                style={{ textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}
              >
                {slide.title}
              </h1>

              {/* Excerpt */}
              <p
                className={`text-white/70 text-sm lg:text-base leading-relaxed mb-6 line-clamp-2 transition-all duration-500 delay-100 ${
                  transitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
                }`}
              >
                {slide.excerpt}
              </p>

              {/* Date */}
              <div className={`text-white/40 text-xs mb-6 transition-all duration-500 delay-150 ${transitioning ? 'opacity-0' : 'opacity-100'}`}>
                📅 {slide.date}
              </div>

              {/* CTAs */}
              <div className={`flex flex-wrap gap-3 transition-all duration-500 delay-200 ${transitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                <button className="btn-gold">Haberi Oku</button>
                <button className="btn-outline">Tüm Haberler</button>
              </div>

              {/* Slider dots */}
              <div className="flex items-center gap-2 mt-8">
                {heroSlides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    aria-label={`Slayt ${i + 1}`}
                    className={`slider-dot ${i === current ? 'active' : ''}`}
                  />
                ))}
                {/* Prev/Next */}
                <div className="ml-auto flex gap-2">
                  <button
                    onClick={() => goTo((current - 1 + total) % total)}
                    aria-label="Önceki"
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/60 transition-all text-sm"
                  >
                    ‹
                  </button>
                  <button
                    onClick={next}
                    aria-label="Sonraki"
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/60 transition-all text-sm"
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>

            {/* Side featured headlines */}
            <div className="hidden lg:flex flex-col justify-center w-72 xl:w-80">
              <div className="glass-dark rounded-xl overflow-hidden">
                <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
                  <span className="w-1.5 h-4 rounded-full bg-gs-gold" />
                  <span className="text-white/90 text-sm font-semibold font-heading tracking-wide uppercase">Öne Çıkan</span>
                </div>
                <div className="divide-y divide-white/5">
                  {featuredHeadlines.map((h) => (
                    <a
                      key={h.id}
                      href="#"
                      className="flex gap-3 p-4 hover:bg-white/5 transition-colors duration-200 group"
                    >
                      <div className="flex-1 min-w-0">
                        <div
                          className="badge mb-1.5 w-fit"
                          style={{ background: categoryColors[h.category] || '#E8A000', color: h.category === 'Kulüp' ? '#000' : '#fff', fontSize: '9px' }}
                        >
                          {h.category}
                        </div>
                        <p className="text-white/80 text-sm leading-snug line-clamp-2 group-hover:text-gs-gold transition-colors duration-200">
                          {h.title}
                        </p>
                        <span className="text-white/30 text-xs mt-1 block">{h.time}</span>
                      </div>
                      <div className="flex-shrink-0 w-16 h-12 rounded-lg skeleton" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" preserveAspectRatio="none">
            <path d="M0 64L1440 64L1440 32C1200 0 960 64 720 32C480 0 240 64 0 32L0 64Z" fill="#0A0A0A"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
