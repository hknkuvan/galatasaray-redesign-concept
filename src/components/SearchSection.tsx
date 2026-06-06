'use client';

import { useState } from 'react';

export default function SearchSection() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Tüm Haberler');

  const categories = ['Tüm Haberler', 'Futbol', 'Basketbol', 'Voleybol', 'Branşlar', 'Kulüp', 'GSTV'];

  return (
    <section className="py-12 bg-gs-dark border-t border-white/5" aria-label="Haber Arama">
      <div className="gs-container">
        <div className="bg-gs-dark-card rounded-2xl p-6 lg:p-8 border border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-6 rounded-full bg-gs-gold" />
            <h2 className="font-heading text-lg lg:text-xl font-bold text-white tracking-wide uppercase">
              Haber Arama
            </h2>
          </div>

          <form onSubmit={(e) => e.preventDefault()} role="search">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Category selector */}
              <div className="relative sm:w-48 flex-shrink-0">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="gs-input appearance-none pr-8 cursor-pointer"
                  aria-label="Kategori seç"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat} className="bg-gs-dark">
                      {cat}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none">▾</div>
              </div>

              {/* Search input */}
              <div className="flex-1 relative">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Aramak istediğiniz haberi yazın..."
                  className="gs-input pl-10"
                  aria-label="Haber ara"
                />
                <svg
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
              </div>

              {/* Search button */}
              <button type="submit" className="btn-gold flex-shrink-0 px-6 flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4" aria-hidden="true">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
                Haber Ara
              </button>
            </div>
          </form>

          {/* Quick tags */}
          <div className="flex items-center gap-2 flex-wrap mt-4">
            <span className="text-white/30 text-xs">Popüler:</span>
            {['Fikstür', 'Forma', 'Transfer', 'Maç Sonucu', 'GSPlus'].map((tag) => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                className="text-xs text-white/50 hover:text-gs-gold border border-white/10 hover:border-gs-gold/30 px-2.5 py-1 rounded-full transition-all duration-200"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
