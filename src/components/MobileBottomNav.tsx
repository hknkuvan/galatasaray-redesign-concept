'use client';

import Link from 'next/link';

export default function MobileBottomNav() {
  const items = [
    { label: 'Fikstür', icon: '📅', href: '#' },
    { label: 'Haberler', icon: '📰', href: '#' },
    { label: 'Bilet', icon: '🎫', href: '#', highlight: true },
    { label: 'GSStore', icon: '🛍', href: '#' },
    { label: 'GSPlus', icon: '⭐', href: '#' },
  ];

  return (
    <nav
      className="mobile-bottom-nav md:hidden"
      aria-label="Mobil Alt Navigasyon"
    >
      <div className="flex items-center justify-around px-2">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`flex flex-col items-center gap-1 py-1 px-2 rounded-xl transition-all duration-200 min-w-[56px] ${
              item.highlight
                ? 'text-gs-gold bg-gs-gold/10'
                : 'text-white/60 hover:text-gs-gold'
            }`}
            aria-label={item.label}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-[10px] font-medium leading-none">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
