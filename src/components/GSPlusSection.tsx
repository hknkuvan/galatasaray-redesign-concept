'use client';

export default function GSPlusSection() {
  const benefits = [
    { icon: '🎥', label: 'Özel Videolar', desc: 'Sadece üyelere özel içerikler' },
    { icon: '🎙', label: 'Röportajlar', desc: 'Oyuncu ve teknik ekip söyleşileri' },
    { icon: '📸', label: 'Kamera Arkası', desc: 'Perde arkasından anlara tanıklık et' },
    { icon: '🎁', label: 'Kampanya Avantajları', desc: 'Özel indirim ve teklifler' },
  ];

  return (
    <section
      className="py-16 lg:py-24 relative overflow-hidden"
      aria-label="GSPlus"
      style={{ background: 'linear-gradient(135deg, #3A0000 0%, #6B1010 30%, #8B1A1A 50%, #6B1010 70%, #0A0A0A 100%)' }}
    >
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10" aria-hidden="true"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #E8A000 0%, transparent 50%), radial-gradient(circle at 80% 50%, #E8A000 0%, transparent 50%)' }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gs-gold/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gs-gold/20 to-transparent" />

      {/* Watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none" aria-hidden="true">
        <span className="font-heading text-[300px] font-bold text-white leading-none">+</span>
      </div>

      <div className="relative z-10 gs-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            {/* GSPlus logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gs-gold rounded-lg px-3 py-1.5 flex items-center gap-1">
                <span className="text-gs-black font-heading text-xl font-bold">⚡</span>
                <span className="text-gs-black font-heading text-2xl font-bold tracking-tight">GSPlus</span>
              </div>
              <div className="h-px flex-1 bg-gs-gold/30" />
            </div>

            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white leading-tight mb-4">
              Taraftarlığını Bir Üst Seviyeye Taşı
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Özel içerikler, röportajlar ve taraftara özel deneyimler GSPlus'ta.
              Galatasaray'ın kalp atışlarını hisseden tek platform.
            </p>

            {/* Benefits grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {benefits.map((b) => (
                <div key={b.label} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/8">
                  <span className="text-2xl flex-shrink-0">{b.icon}</span>
                  <div>
                    <div className="text-white font-semibold text-sm">{b.label}</div>
                    <div className="text-white/50 text-xs leading-relaxed">{b.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="#" className="btn-gold px-8 py-3">⭐ GSPlus'a Katıl</a>
              <a href="#" className="btn-outline px-8 py-3">Avantajları Gör</a>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative hidden lg:block overflow-hidden">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-gs-gold/20 animate-spin" style={{ animationDuration: '30s' }} />
              {/* Inner ring */}
              <div className="absolute inset-8 rounded-full border border-gs-gold/10" />
              {/* Center */}
              <div className="absolute inset-16 rounded-full bg-gradient-to-br from-gs-gold/20 to-gs-gold/5 border border-gs-gold/30 flex items-center justify-center">
                <div className="text-center">
                  <div className="font-heading text-5xl font-bold text-gs-gold">GS</div>
                  <div className="text-white/60 text-xs tracking-widest uppercase">Plus</div>
                </div>
              </div>
              {/* Floating badges */}
              {benefits.map((b, i) => {
                const positions = [
                  'top-4 left-1/2 -translate-x-1/2',
                  'right-4 top-1/2 -translate-y-1/2',
                  'bottom-4 left-1/2 -translate-x-1/2',
                  'left-4 top-1/2 -translate-y-1/2',
                ];
                return (
                  <div
                    key={b.label}
                    className={`absolute ${positions[i]} glass-dark rounded-xl px-3 py-2 flex items-center gap-2 whitespace-nowrap`}
                  >
                    <span className="text-lg">{b.icon}</span>
                    <span className="text-white/80 text-xs font-medium">{b.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
