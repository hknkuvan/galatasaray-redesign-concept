'use client';

import { videos } from '@/lib/mockData';

const tagColors: Record<string, string> = {
  'Maç Özeti': '#8B1A1A',
  'Röportaj': '#1A5A8B',
  'Antrenman': '#1A7A4A',
  'Kamera Arkası': '#4A1A8B',
  'GSTV': '#C47000',
};

function PlayButton({ size = 'lg' }: { size?: 'sm' | 'lg' }) {
  const s = size === 'lg' ? 'w-14 h-14' : 'w-10 h-10';
  const icon = size === 'lg' ? 'text-2xl' : 'text-lg';
  return (
    <div className={`play-btn ${s} shadow-xl`}>
      <span className={`${icon} text-gs-red ml-1`}>▶</span>
    </div>
  );
}

export default function GSTVSection() {
  const featured = videos.find((v) => v.featured);
  const rest = videos.filter((v) => !v.featured);
  const tags = ['GSTV', 'Röportaj', 'Maç Özeti', 'Antrenman', 'Kamera Arkası'];

  return (
    <section className="py-14 lg:py-20 bg-gs-dark border-t border-white/5" aria-label="GSTV Videolar">
      <div className="gs-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex items-center gap-2 bg-gs-red/20 border border-gs-red/30 rounded-full px-3 py-1">
                <span className="w-2 h-2 rounded-full bg-gs-red animate-pulse" />
                <span className="text-gs-red text-xs font-bold font-heading tracking-widest">GSTV</span>
              </div>
            </div>
            <h2 className="font-heading text-2xl lg:text-3xl font-bold text-white tracking-wide section-title-underline">
              VİDEOLAR
            </h2>
            <p className="text-white/40 text-sm mt-3">Galatasaray&apos;ın gözlerinden dünyayı keşfet</p>
          </div>
          <div className="flex gap-2">
            <a href="#" className="btn-primary py-2 px-4 text-xs">▶ GSTV&apos;yi İzle</a>
            <a href="#" className="btn-outline py-2 px-4 text-xs">Tüm Videolar ›</a>
          </div>
        </div>

        {/* Video tags */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-7 swipe-scroll">
          {tags.map((tag, i) => (
            <button
              key={tag}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                i === 0
                  ? 'border-gs-gold/40 text-gs-gold bg-gs-gold/10'
                  : 'border-white/10 text-white/60 hover:text-white hover:border-white/30'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {/* Featured large video */}
          {featured && (
            <div className="lg:col-span-2">
              <article className="relative rounded-2xl overflow-hidden group cursor-pointer image-zoom border border-white/5 hover:border-gs-gold/20 transition-all duration-300">
                <div className="h-56 sm:h-72 lg:h-80 relative skeleton">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <PlayButton size="lg" />
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-2 py-0.5 rounded font-mono">
                    {featured.duration}
                  </div>
                  <div className="absolute top-4 right-4 bg-black/50 text-white/60 text-xs px-2 py-0.5 rounded flex items-center gap-1">
                    👁 {featured.views}
                  </div>
                </div>
                <div className="p-4 bg-gs-dark-card">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="badge text-[10px]"
                      style={{ background: tagColors[featured.category] || '#8B1A1A', color: '#fff' }}
                    >
                      {featured.category}
                    </span>
                    <span className="text-white/30 text-xs">{featured.date}</span>
                  </div>
                  <h3 className="font-heading text-white font-bold text-lg leading-tight group-hover:text-gs-gold transition-colors line-clamp-2">
                    {featured.title}
                  </h3>
                </div>
              </article>
            </div>
          )}

          {/* Smaller videos */}
          <div className="flex flex-col gap-4">
            {rest.map((video) => (
              <article
                key={video.id}
                className="flex gap-3 bg-gs-dark-card rounded-xl overflow-hidden group cursor-pointer hover:bg-gs-gray transition-all duration-200 border border-white/5 hover:border-gs-gold/20"
              >
                <div className="w-28 relative flex-shrink-0 image-zoom">
                  <div className="h-full min-h-[80px] skeleton" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <PlayButton size="sm" />
                  </div>
                  <div className="absolute bottom-1.5 right-1.5 bg-black/70 text-white text-[9px] px-1.5 py-0.5 rounded font-mono">
                    {video.duration}
                  </div>
                </div>
                <div className="flex-1 p-3 min-w-0">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span
                      className="badge text-[9px]"
                      style={{ background: tagColors[video.category] || '#8B1A1A', color: '#fff' }}
                    >
                      {video.category}
                    </span>
                  </div>
                  <h3 className="text-white/85 text-sm font-medium leading-snug line-clamp-2 group-hover:text-gs-gold transition-colors">
                    {video.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-white/30 text-xs">{video.date}</span>
                    <span className="text-white/20 text-xs">·</span>
                    <span className="text-white/30 text-xs">👁 {video.views}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
