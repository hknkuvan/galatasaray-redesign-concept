'use client';

import { branches } from '@/lib/mockData';

export default function BranchesSection() {
  return (
    <section className="py-14 lg:py-20 bg-gradient-to-b from-gs-black to-gs-dark" aria-label="Branşlar">
      <div className="gs-container">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-heading text-2xl lg:text-3xl font-bold text-white tracking-wide section-title-underline">
              BRANŞLARIMIZ
            </h2>
            <p className="text-white/40 text-sm mt-3">Çok branşlı bir spor kulübü</p>
          </div>
          <a href="#" className="btn-outline hidden sm:inline-flex text-xs">Tüm Branşlar ›</a>
        </div>

        {/* Desktop grid */}
        <div className="hidden sm:grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {branches.map((branch) => (
            <a
              key={branch.id}
              href="#"
              className="group relative bg-gs-dark-card rounded-xl p-4 border border-white/5 hover:border-gs-gold/30 transition-all duration-300 card-hover overflow-hidden"
              aria-label={`${branch.name} branşı`}
            >
              {/* BG accent */}
              <div
                className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-xl"
                style={{ background: branch.color }}
                aria-hidden="true"
              />
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${branch.color}22`, border: `1px solid ${branch.color}44` }}
              >
                {branch.icon}
              </div>
              <h3 className="font-heading text-white font-semibold text-sm leading-tight mb-1 group-hover:text-gs-gold transition-colors">
                {branch.name}
              </h3>
              <p className="text-white/40 text-xs mb-2">{branch.desc}</p>
              <div className="text-xs" style={{ color: branch.color }}>{branch.memberCount} sporcu</div>
              <div className="absolute bottom-3 right-3 text-white/20 group-hover:text-gs-gold transition-colors text-sm">›</div>
            </a>
          ))}
        </div>

        {/* Mobile swipe */}
        <div className="sm:hidden swipe-scroll flex gap-3 pb-2">
          {branches.map((branch) => (
            <a
              key={branch.id}
              href="#"
              className="flex-shrink-0 w-28 rounded-xl p-3 border border-white/8 bg-gs-dark-card hover:border-gs-gold/30 transition-all duration-200 group"
              aria-label={`${branch.name} branşı`}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-2"
                style={{ background: `${branch.color}22` }}
              >
                {branch.icon}
              </div>
              <div className="font-heading text-white text-xs font-semibold">{branch.name}</div>
              <div className="text-white/40 text-[10px] mt-0.5">{branch.memberCount}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
