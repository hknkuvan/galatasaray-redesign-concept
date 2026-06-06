'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { navItems } from '@/lib/mockData';

export default function MainHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const GsLogo = () => (
    <div className="flex items-center gap-3">
      {/* Gerçek GS Logosu */}
      <div className="relative w-12 h-12 flex-shrink-0 drop-shadow-lg">
        <Image
          src="/gs-logo.png"
          alt="Galatasaray Spor Kulübü Logosu"
          width={48}
          height={48}
          className="w-full h-full object-contain"
          priority
        />
      </div>
      <div>
        <div className="font-heading text-white text-xl font-bold tracking-wider leading-none">
          GALATASARAY
        </div>
        <div className="text-gs-gold/70 text-[10px] tracking-[0.2em] uppercase leading-none mt-0.5">
          Resmi İnternet Sitesi
        </div>
      </div>
    </div>
  );

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-gs-black/95 backdrop-blur-xl shadow-2xl border-b border-white/5 py-2'
            : 'bg-gradient-to-b from-gs-black to-gs-black/90 backdrop-blur-sm py-3'
        }`}
      >
        <div className="gs-container">
          {/* Desktop layout */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 mr-4">
              <GsLogo />
            </Link>

            {/* Nav */}
            <nav className="flex items-center gap-0.5 flex-1" ref={menuRef}>
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => item.megaMenu && item.megaMenu.length > 0 && setActiveMenu(item.label)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <Link
                    href={item.href}
                    className={`relative px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-200 whitespace-nowrap rounded
                      ${activeMenu === item.label
                        ? 'text-gs-gold'
                        : 'text-white/80 hover:text-gs-gold'
                      }
                    `}
                  >
                    {item.label}
                    {item.megaMenu && item.megaMenu.length > 0 && (
                      <span className="ml-1 text-[10px] text-white/30">▾</span>
                    )}
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gs-gold rounded-full transition-all duration-300 ${
                        activeMenu === item.label ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    />
                  </Link>

                  {/* Mega menu */}
                  {item.megaMenu && item.megaMenu.length > 0 && activeMenu === item.label && (
                    <div className="mega-menu absolute top-full left-0 mt-1 bg-gs-dark border border-white/8 rounded-lg shadow-2xl min-w-[200px] py-2 z-50">
                      {item.megaMenu.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="block px-4 py-2.5 text-sm text-white/70 hover:text-gs-gold hover:bg-white/5 transition-colors duration-150 border-l-2 border-transparent hover:border-gs-gold"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2 flex-shrink-0 ml-auto">
              {/* Search */}
              <button aria-label="Ara" className="w-8 h-8 flex items-center justify-center text-white/60 hover:text-gs-gold transition-colors duration-200">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4.5 h-4.5">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
              </button>

              {/* GSTV */}
              <Link href="#" className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/5 border border-white/10 hover:border-gs-gold/40 hover:bg-gs-gold/10 transition-all duration-200 text-sm font-medium text-white/80 hover:text-gs-gold">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                  <path d="M12 3C6.486 3 2 7.486 2 13s4.486 10 10 10 10-4.486 10-10S17.514 3 12 3zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-1-5.5l5-3-5-3v6z"/>
                </svg>
                GSTV
              </Link>

              {/* Bilet Al */}
              <Link href="#" className="btn-gold px-4 py-2 text-xs animate-pulse-gold">
                🎫 Bilet Al
              </Link>

              {/* User icon */}
              <button aria-label="Hesabım" className="w-8 h-8 flex items-center justify-center text-white/60 hover:text-gs-gold transition-colors duration-200">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4.5 h-4.5">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile layout */}
          <div className="lg:hidden flex items-center justify-between">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <GsLogo />
            </Link>
            <div className="flex items-center gap-3">
              <button aria-label="Ara" className="text-white/60 hover:text-gs-gold transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menüyü Aç/Kapat"
                aria-expanded={mobileOpen}
                className="relative w-9 h-9 flex flex-col items-center justify-center gap-1.5"
              >
                <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
                <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 z-30 lg:hidden transition-all duration-400 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ top: 0 }}
      >
        <div className="absolute inset-0 bg-gs-black/98 backdrop-blur-xl" onClick={() => setMobileOpen(false)} />
        <div className={`relative h-full overflow-y-auto pt-20 pb-24 transition-transform duration-400 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="px-6 space-y-1">
            {navItems.map((item, i) => (
              <div key={item.label} style={{ animationDelay: `${i * 50}ms` }} className={mobileOpen ? 'animate-fade-in-up' : ''}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-4 border-b border-white/8 text-white/90 hover:text-gs-gold transition-colors duration-200 font-heading text-xl tracking-wide"
                >
                  {item.label}
                  <span className="text-white/30 text-sm">›</span>
                </Link>
              </div>
            ))}

            {/* Mobile quick actions */}
            <div className="pt-6 flex flex-col gap-3">
              <Link href="#" onClick={() => setMobileOpen(false)} className="btn-gold text-center py-3">
                🎫 Bilet Al
              </Link>
              <Link href="#" onClick={() => setMobileOpen(false)} className="btn-primary text-center py-3">
                ▶ GSTV'yi İzle
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
