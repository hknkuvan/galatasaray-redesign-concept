'use client';

import { heritageStats } from '@/lib/mockData';

export default function HeritageSection() {
  return (
    <section
      className="py-16 lg:py-24 relative overflow-hidden"
      aria-label="Galatasaray Tarihçe"
      style={{ background: 'linear-gradient(180deg, #0A0A0A 0%, #0F0A00 50%, #0A0A0A 100%)' }}
    >
      {/* Decorative gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #E8A000, transparent)' }} aria-hidden="true"
      />

      {/* Vertical timeline line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gs-gold/20 to-transparent hidden lg:block pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 gs-container">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-gs-gold/10 border border-gs-gold/20 rounded-full px-4 py-2 mb-5">
            <span className="text-gs-gold text-xs font-bold tracking-widest uppercase">1905'ten Bugüne</span>
          </div>
          <h2 className="font-heading text-3xl lg:text-5xl font-bold text-white leading-tight mb-4">
            GALATASARAY
            <span className="text-gradient-gold block">MİRASI</span>
          </h2>
          <p className="text-white/50 text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
            Ali Sami Yen'in kurduğu kulüp, bir asrı aşan tarihi, avrupa başarıları,
            şampiyonluk kültürü ve milyonlarca taraftarıyla yaşıyor.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {heritageStats.map((stat) => (
            <div
              key={stat.value}
              className="group relative bg-gs-dark-card rounded-2xl p-5 lg:p-6 border border-white/5 hover:border-gs-gold/30 transition-all duration-300 card-hover text-center overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-gs-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
              <div className="relative z-10">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="font-heading text-3xl lg:text-4xl font-bold text-gs-gold mb-1">{stat.value}</div>
                <div className="text-white/60 text-sm leading-tight">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Heritage timeline highlights */}
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            {
              year: '1905',
              title: 'Kuruluş',
              desc: 'Ali Sami Yen tarafından Galatasaray Lisesi\'nde kurulan kulüp, Türk sporunun köklü mirasının temelini attı.',
              icon: '📜',
            },
            {
              year: '2000',
              title: 'UEFA Kupası Zaferi',
              desc: 'Galatasaray, UEFA Kupası\'nı kazanarak Türk futbolunu dünya haritasına yazan ilk kulüp oldu.',
              icon: '🏆',
            },
            {
              year: 'Bugün',
              title: 'Çok Branşlı Güç',
              desc: '9 aktif branş, binlerce sporcu ve milyonlarca taraftarla Galatasaray büyümekten, kazanmaktan vazgeçmiyor.',
              icon: '⭐',
            },
          ].map((item) => (
            <div
              key={item.year}
              className="relative bg-gs-dark-card rounded-2xl p-6 border border-white/5 hover:border-gs-gold/20 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gs-gold/10 border border-gs-gold/20 flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-gs-gold/20 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <div className="text-gs-gold font-bold font-heading text-sm mb-1">{item.year}</div>
                  <h3 className="font-heading text-white font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <a href="#" className="btn-outline px-8 py-3">📖 Tarihimizi Keşfet</a>
        </div>
      </div>
    </section>
  );
}
