'use client';

export default function CampaignSection() {
  return (
    <section className="py-10 bg-gs-dark border-t border-white/5" aria-label="Kampanyalar">
      <div className="gs-container">
        <div className="grid md:grid-cols-2 gap-5">
          {/* GSPara campaign */}
          <div
            className="relative rounded-2xl p-6 lg:p-8 overflow-hidden border border-gs-gold/20 group cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #1A1000 0%, #2A1A00 50%, #1A0800 100%)' }}
          >
            <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300"
              style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, #E8A000, transparent 60%)' }} aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gs-gold rounded-lg px-3 py-1.5">
                  <span className="font-heading text-gs-black font-bold text-lg">💳 GSPara</span>
                </div>
              </div>
              <h3 className="font-heading text-white text-xl lg:text-2xl font-bold mb-2">
                GSPara ile Galatasaray Ayrıcalıklarını Keşfet
              </h3>
              <p className="text-white/60 text-sm leading-relaxed mb-5">
                Her harcamanda GSPara kazan, özel kampanyalara katıl ve Galatasaray deneyimini bir adım öteye taşı.
              </p>
              <a href="#" className="btn-gold px-6 py-2.5 text-sm">Kampanyayı İncele →</a>
            </div>
          </div>

          {/* Membership campaign */}
          <div
            className="relative rounded-2xl p-6 lg:p-8 overflow-hidden border border-gs-red/20 group cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #1A0000 0%, #2A0808 50%, #1A0000 100%)' }}
          >
            <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300"
              style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, #8B1A1A, transparent 60%)' }} aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gs-red rounded-lg px-3 py-1.5">
                  <span className="font-heading text-white font-bold text-lg">👤 Üyelik</span>
                </div>
              </div>
              <h3 className="font-heading text-white text-xl lg:text-2xl font-bold mb-2">
                Galatasaray Ailesinin Resmi Bir Parçası Ol
              </h3>
              <p className="text-white/60 text-sm leading-relaxed mb-5">
                Üye ol, Galatasaray'ın tüm ayrıcalıklarından faydalan. Bilet önceliği, GSPlus ve daha fazlası.
              </p>
              <a href="#" className="btn-primary px-6 py-2.5 text-sm">Üye Ol →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
