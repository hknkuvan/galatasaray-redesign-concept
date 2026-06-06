'use client';

import { sponsors } from '@/lib/mockData';

export default function SponsorsSection() {
  return (
    <section className="py-12 lg:py-16 bg-gs-off-white border-t border-gray-200" aria-label="Sponsorlarımız">
      <div className="gs-container">
        <div className="text-center mb-8">
          <h2 className="font-heading text-xl lg:text-2xl font-bold text-gray-800 tracking-wide">
            SPONSORLARIMIZ
          </h2>
          <div className="gold-divider mx-auto mt-3" />
        </div>

        {/* Sponsor logos grid */}
        <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-8">
          {sponsors.map((sponsor) => (
            <a
              key={sponsor.name}
              href="#"
              className="sponsor-logo group relative flex items-center justify-center"
              aria-label={sponsor.name}
              title={`${sponsor.name} — ${sponsor.category}`}
            >
              {/* Placeholder box for sponsor logo */}
              <div className="h-8 lg:h-10 flex items-center">
                <div
                  className="h-8 rounded flex items-center justify-center px-4 border border-gray-200 bg-white shadow-sm group-hover:shadow-md transition-all duration-200"
                  style={{ minWidth: '80px' }}
                >
                  <span className="text-gray-400 font-bold text-xs lg:text-sm font-heading tracking-wide whitespace-nowrap">
                    {sponsor.name.toUpperCase()}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <p className="text-center text-gray-400 text-xs mt-8">
          Galatasaray Spor Kulübü'nün değerli iş ortaklarına teşekkürlerimizle.
        </p>
      </div>
    </section>
  );
}
