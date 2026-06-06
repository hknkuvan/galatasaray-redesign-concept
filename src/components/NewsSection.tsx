'use client';

import { useState } from 'react';
import { latestNews } from '@/lib/mockData';

const categories = ['Tümü', 'Futbol', 'Basketbol', 'Voleybol', 'Branşlar', 'Kulüp'];

const categoryColors: Record<string, string> = {
  Futbol: '#8B1A1A',
  Basketbol: '#C47000',
  Voleybol: '#1A5A8B',
  Branşlar: '#1A7A4A',
  Kulüp: '#E8A000',
  'Su Topu': '#0A3A6A',
  Atletizm: '#4A1A8B',
};

function NewsCard({ item, size = 'small' }: { item: typeof latestNews[0]; size?: 'large' | 'medium' | 'small' }) {
  const catColor = categoryColors[item.category] || '#E8A000';
  const isLarge = size === 'large';
  const isMedium = size === 'medium';

  if (isLarge) {
    return (
      <article className="relative rounded-2xl overflow-hidden card-hover image-zoom h-full min-h-[320px] lg:min-h-[420px] group cursor-pointer border border-white/5 hover:border-gs-gold/20 transition-all duration-300">
        {/* Image placeholder */}
        <div className="absolute inset-0 skeleton" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        {/* Decorative */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `linear-gradient(135deg, ${catColor}22, transparent)` }} />

        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <div className="flex items-center gap-2 mb-3">
            <span className="badge text-xs" style={{ background: catColor, color: catColor === '#E8A000' ? '#000' : '#fff' }}>
              {item.category}
            </span>
            <span className="text-white/40 text-xs">{item.date}</span>
          </div>
          <h3 className="font-heading text-white text-xl lg:text-2xl font-bold leading-tight mb-2 group-hover:text-gs-gold transition-colors line-clamp-3">
            {item.title}
          </h3>
          <p className="text-white/60 text-sm leading-relaxed line-clamp-2 mb-4">{item.excerpt}</p>
          <a href="#" className="inline-flex items-center gap-1 text-gs-gold text-sm font-semibold hover:gap-2 transition-all">
            Devamını Oku <span>→</span>
          </a>
        </div>
      </article>
    );
  }

  if (isMedium) {
    return (
      <article className="bg-gs-dark-card rounded-xl overflow-hidden card-hover image-zoom group cursor-pointer border border-white/5 hover:border-gs-gold/20 transition-all duration-300">
        <div className="h-40 relative skeleton">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-3 left-3">
            <span className="badge text-[10px]" style={{ background: catColor, color: catColor === '#E8A000' ? '#000' : '#fff' }}>
              {item.category}
            </span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-heading text-white font-semibold text-base leading-tight mb-2 group-hover:text-gs-gold transition-colors line-clamp-2">
            {item.title}
          </h3>
          <p className="text-white/50 text-xs leading-relaxed line-clamp-2 mb-3">{item.excerpt}</p>
          <div className="flex items-center justify-between">
            <span className="text-white/30 text-xs">{item.date}</span>
            <a href="#" className="text-gs-gold text-xs font-medium hover:underline">Oku →</a>
          </div>
        </div>
      </article>
    );
  }

  // small
  return (
    <article className="flex gap-3 p-3 rounded-xl bg-white/3 hover:bg-white/6 border border-white/5 hover:border-gs-gold/20 transition-all duration-200 group cursor-pointer image-zoom">
      <div className="w-20 h-16 rounded-lg skeleton flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-1.5">
          <span className="badge text-[9px]" style={{ background: catColor, color: catColor === '#E8A000' ? '#000' : '#fff' }}>
            {item.category}
          </span>
          <span className="text-white/30 text-[10px]">{item.date}</span>
        </div>
        <h3 className="text-white/85 text-sm font-medium leading-snug line-clamp-2 group-hover:text-gs-gold transition-colors">
          {item.title}
        </h3>
      </div>
    </article>
  );
}

export default function NewsSection() {
  const [activeCategory, setActiveCategory] = useState('Tümü');

  const filtered = activeCategory === 'Tümü'
    ? latestNews
    : latestNews.filter((n) => n.category === activeCategory || (activeCategory === 'Branşlar' && ['Su Topu', 'Atletizm', 'Yüzme'].includes(n.category)));

  const featured = filtered[0];
  const medium = filtered.slice(1, 3);
  const small = filtered.slice(3);

  return (
    <section className="py-14 lg:py-20 bg-gs-black" aria-label="Haberler">
      <div className="gs-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-heading text-2xl lg:text-3xl font-bold text-white tracking-wide section-title-underline">
              SON DAKİKA HABERLERİ
            </h2>
            <p className="text-white/40 text-sm mt-3">Galatasaray'dan tüm gelişmeler</p>
          </div>
          <a href="#" className="btn-outline hidden sm:inline-flex text-xs">Tüm Haberler ›</a>
        </div>

        {/* Category filter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 swipe-scroll">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                activeCategory === cat
                  ? 'bg-gs-red border-gs-red text-white shadow-lg shadow-gs-red/20'
                  : 'border-white/10 text-white/60 hover:text-white hover:border-white/30 bg-white/3'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* News grid */}
        {featured && (
          <div className="grid lg:grid-cols-3 gap-5 mb-5">
            {/* Featured large */}
            <div className="lg:col-span-2">
              <NewsCard item={featured} size="large" />
            </div>
            {/* Two medium */}
            <div className="flex flex-col gap-5">
              {medium.map((item) => (
                <NewsCard key={item.id} item={item} size="medium" />
              ))}
            </div>
          </div>
        )}

        {/* Small news grid */}
        {small.length > 0 && (
          <>
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-white/6" />
              <span className="text-white/30 text-xs font-medium uppercase tracking-widest">Diğer Haberler</span>
              <div className="flex-1 h-px bg-white/6" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {small.slice(0, 8).map((item) => (
                <NewsCard key={item.id} item={item} size="small" />
              ))}
            </div>
          </>
        )}

        {/* Load more */}
        <div className="text-center mt-8">
          <button className="btn-outline px-8">
            Daha Fazla Haber Yükle
          </button>
        </div>
      </div>
    </section>
  );
}
