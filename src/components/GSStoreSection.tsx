'use client';

import { gsStoreProducts } from '@/lib/mockData';

export default function GSStoreSection() {
  return (
    <section className="py-14 lg:py-20 bg-gs-black border-t border-white/5" aria-label="GSStore">
      <div className="gs-container">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-heading text-gs-gold text-lg font-bold">🛍</span>
              <span className="text-white/40 text-xs tracking-widest uppercase">Resmi Mağaza</span>
            </div>
            <h2 className="font-heading text-2xl lg:text-3xl font-bold text-white tracking-wide section-title-underline">
              GSSTORE
            </h2>
            <p className="text-white/40 text-sm mt-3">Resmi ürünler ve koleksiyonlar</p>
          </div>
          <a href="#" className="btn-gold hidden sm:inline-flex text-xs px-5 py-2.5">
            🛍 GSStore'a Git ›
          </a>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {gsStoreProducts.map((product) => (
            <article
              key={product.id}
              className="group bg-gs-dark-card rounded-2xl overflow-hidden border border-white/5 hover:border-gs-gold/30 transition-all duration-300 card-hover cursor-pointer"
            >
              {/* Product image */}
              <div className="relative aspect-square image-zoom overflow-hidden">
                <div className="absolute inset-0 skeleton" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-2 left-2">
                    <span
                      className="badge text-[9px] lg:text-[10px]"
                      style={{
                        background: product.badge === 'Yeni Sezon' ? '#E8A000' : '#8B1A1A',
                        color: product.badge === 'Yeni Sezon' ? '#000' : '#fff',
                      }}
                    >
                      {product.badge}
                    </span>
                  </div>
                )}
                {/* Quick view hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-sm font-medium bg-white/20 px-4 py-2 rounded-full border border-white/30">
                    Hızlı Bakış
                  </span>
                </div>
              </div>

              {/* Product info */}
              <div className="p-3 lg:p-4">
                <div className="text-white/40 text-[10px] uppercase tracking-wider mb-1">{product.category}</div>
                <h3 className="text-white/90 text-sm font-medium leading-snug line-clamp-2 mb-2 group-hover:text-gs-gold transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-gs-gold font-bold text-base font-heading">{product.price}</span>
                  <button className="text-xs bg-gs-red/80 hover:bg-gs-red text-white px-2.5 py-1 rounded-lg transition-colors">
                    İncele
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a href="#" className="btn-gold px-10 py-3 sm:hidden inline-flex">🛍 GSStore'da Alışverişe Başla</a>
        </div>

        {/* Bottom banner */}
        <div className="mt-8 rounded-2xl overflow-hidden relative p-6 lg:p-8 border border-gs-gold/20"
          style={{ background: 'linear-gradient(135deg, #1A0808 0%, #2A1010 50%, #1A0808 100%)' }}
        >
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, #E8A000, transparent 60%)' }} aria-hidden="true" />
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-heading text-xl lg:text-2xl font-bold text-white mb-1">
                2026-2027 Sezonu Formalarını Kaçırma!
              </h3>
              <p className="text-white/60 text-sm">Yeni sezon koleksiyonu şimdi GSStore'da.</p>
            </div>
            <a href="#" className="btn-gold flex-shrink-0 px-6 py-3">Koleksiyonu İncele →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
