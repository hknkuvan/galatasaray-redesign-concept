'use client';

import { useState, useEffect } from 'react';
import { matches } from '@/lib/mockData';

function CountdownUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gs-black/60 border border-gs-gold/20 rounded-lg flex items-center justify-center font-heading text-2xl lg:text-3xl font-bold text-gs-gold tabular-nums">
        {value}
      </div>
      <span className="text-white/40 text-[10px] mt-1 uppercase tracking-widest">{label}</span>
    </div>
  );
}

function TeamCrest({ name, shortName, isHome }: { name: string; shortName: string; isHome: boolean }) {
  const color = shortName === 'GS' ? '#E8A000' : shortName === 'FB' ? '#003F7F' : '#1A3A7A';
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="w-14 h-14 lg:w-16 lg:h-16 rounded-full border-2 flex items-center justify-center font-heading text-lg font-bold text-white"
        style={{ borderColor: color, background: `linear-gradient(135deg, ${color}22, ${color}11)` }}
      >
        {shortName}
      </div>
      <span className="text-white/80 text-xs lg:text-sm font-medium text-center leading-tight max-w-20">{name}</span>
      {isHome && <span className="badge text-[9px]" style={{ background: '#E8A000', color: '#000' }}>EV SAHİBİ</span>}
    </div>
  );
}

export default function MatchCenter() {
  const [countdown, setCountdown] = useState({ days: '00', hours: '00', mins: '00', secs: '00' });

  useEffect(() => {
    const target = new Date(matches.next.date).getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) return;
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setCountdown({
        days: String(d).padStart(2, '0'),
        hours: String(h).padStart(2, '0'),
        mins: String(m).padStart(2, '0'),
        secs: String(s).padStart(2, '0'),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const nextDate = new Date(matches.next.date);
  const dateStr = nextDate.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
  const timeStr = nextDate.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

  return (
    <section className="py-14 lg:py-20 bg-gs-black" aria-label="Maç Merkezi">
      <div className="gs-container">
        {/* Section title */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-heading text-2xl lg:text-3xl font-bold text-white tracking-wide section-title-underline">
              MAÇ MERKEZİ
            </h2>
            <p className="text-white/40 text-sm mt-3">Fikstür, sonuçlar ve biletler</p>
          </div>
          <a href="#" className="btn-outline hidden sm:inline-flex">Tüm Fikstür ›</a>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {/* Previous result */}
          <div className="bg-gs-dark-card rounded-2xl p-5 lg:p-6 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="flex items-center gap-2 mb-5">
              <span className="badge" style={{ background: '#2A2A2A', color: '#fff', fontSize: '10px' }}>Son Maç</span>
              <span className="text-white/40 text-xs">{matches.previous.competition}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <TeamCrest name={matches.previous.homeTeam.name} shortName={matches.previous.homeTeam.shortName} isHome={true} />
              <div className="text-center">
                <div className="font-heading text-4xl lg:text-5xl font-bold text-white">
                  {matches.previous.homeTeam.score}
                  <span className="text-white/30 mx-1">-</span>
                  {matches.previous.awayTeam.score}
                </div>
                <div className="text-white/40 text-xs mt-2 uppercase tracking-widest">Maç Sonu</div>
                <div className="text-white/30 text-xs">{matches.previous.date}</div>
                <div className="mt-2">
                  <span className="text-green-400 text-xs font-bold bg-green-400/10 px-2 py-0.5 rounded">GALİBİYET ✓</span>
                </div>
              </div>
              <TeamCrest name={matches.previous.awayTeam.name} shortName={matches.previous.awayTeam.shortName} isHome={false} />
            </div>
          </div>

          {/* Next match */}
          <div className="bg-gradient-to-br from-gs-red-deep via-gs-red-dark to-gs-black rounded-2xl p-5 lg:p-6 border border-gs-red/20 match-glow relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gs-gold to-transparent" />
            <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full opacity-10 blur-2xl bg-gs-gold" aria-hidden="true" />

            <div className="flex items-center justify-between mb-4">
              <span className="badge animate-pulse" style={{ background: '#E8A000', color: '#000', fontSize: '10px' }}>
                ● YAKLAŞIYOR
              </span>
              <span className="text-white/50 text-xs">{matches.next.matchday}</span>
            </div>

            <div className="text-center mb-4">
              <div className="text-white/60 text-xs font-medium uppercase tracking-widest mb-1">{matches.next.competition}</div>
            </div>

            <div className="flex items-center justify-between gap-4 mb-5">
              <TeamCrest name={matches.next.homeTeam.name} shortName={matches.next.homeTeam.shortName} isHome={true} />
              <div className="text-center">
                <div className="font-heading text-3xl font-bold text-white/30">VS</div>
                <div className="text-gs-gold text-sm font-bold mt-1">{dateStr}</div>
                <div className="text-white/60 text-sm">{timeStr}</div>
              </div>
              <TeamCrest name={matches.next.awayTeam.name} shortName={matches.next.awayTeam.shortName} isHome={false} />
            </div>

            {/* Countdown */}
            <div className="flex items-center justify-center gap-2 mb-5">
              <CountdownUnit value={countdown.days} label="Gün" />
              <span className="font-heading text-2xl text-gs-gold/60 pb-4">:</span>
              <CountdownUnit value={countdown.hours} label="Saat" />
              <span className="font-heading text-2xl text-gs-gold/60 pb-4">:</span>
              <CountdownUnit value={countdown.mins} label="Dak" />
              <span className="font-heading text-2xl text-gs-gold/60 pb-4">:</span>
              <CountdownUnit value={countdown.secs} label="San" />
            </div>

            <div className="text-center text-white/40 text-xs mb-4">
              📍 {matches.next.venue}
            </div>

            <div className="flex gap-2">
              <a href="#" className="btn-gold flex-1 text-center py-2.5 text-xs">🎫 Bilet Al</a>
              <a href="#" className="btn-outline flex-1 text-center py-2.5 text-xs">Maç Merkezi</a>
            </div>
          </div>

          {/* Upcoming fixtures */}
          <div className="bg-gs-dark-card rounded-2xl p-5 lg:p-6 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gs-gold/40 to-transparent" />
            <h3 className="font-heading text-white font-semibold tracking-wide text-sm uppercase mb-5 flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-gs-gold" />
              Yaklaşan Maçlar
            </h3>
            <div className="space-y-3">
              {matches.upcoming.map((m) => (
                <a
                  key={m.id}
                  href="#"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/3 hover:bg-white/8 border border-white/5 hover:border-gs-gold/20 transition-all duration-200 group"
                >
                  <div className="text-center min-w-10">
                    <div className="text-gs-gold font-bold text-sm">{m.date}</div>
                    <div className="text-white/40 text-xs">{m.time}</div>
                  </div>
                  <div className="flex-1">
                    <div className="text-white/80 text-sm font-medium group-hover:text-gs-gold transition-colors">
                      {m.homeTeam} <span className="text-white/30">vs</span> {m.awayTeam}
                    </div>
                    <div className="text-white/30 text-xs">{m.competition}</div>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${m.isHome ? 'bg-gs-gold' : 'bg-white/20'}`} title={m.isHome ? 'İç Saha' : 'Deplasman'} />
                </a>
              ))}
            </div>
            <a href="#" className="block text-center text-gs-gold text-xs font-medium mt-4 py-2 border border-gs-gold/20 rounded-lg hover:bg-gs-gold/10 transition-colors">
              Tüm Fikstürü Gör →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
