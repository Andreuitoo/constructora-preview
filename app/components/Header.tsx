'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import LanguageSwitcher from '../components/LanguageSwitcher';
import ThemeToggle from '../components/ThemeToggle';

export default function Header({ scrollY }: { scrollY: number }) {
  const t = useTranslations();

  return (
    <header 
      className="fixed w-full z-50 transition-all duration-500" 
      style={{ 
        background: scrollY > 50 
          ? 'rgba(250, 250, 249, 0.95)' 
          : 'rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(12px)',
        borderBottom: scrollY > 50 ? '1px solid rgba(0,0,0,0.1)' : 'none'
      }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">
        {/* Logo */}
        <div 
          className="font-bold text-xl tracking-tight"
          style={{ 
            color: scrollY > 50 ? '#1F1F1F' : '#FFFFFF',
            fontFamily: 'DM Sans, sans-serif'
          }}
        >
          {t('header.company')}
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
          {['services', 'projects', 'calculator', 'contact'].map((item) => (
            <a 
              key={item}
              href={`#${item}`}
              className="transition-colors duration-300"
              style={{ 
                color: scrollY > 50 ? '#6B7280' : '#E5E7EB',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#10B981'}
              onMouseLeave={(e) => e.currentTarget.style.color = scrollY > 50 ? '#6B7280' : '#E5E7EB'}
            >
              {t(`header.${item}`)}
            </a>
          ))}
        </nav>

        {/* Right side: Theme + Language + Portal */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Language Switcher */}
          <LanguageSwitcher />

          {/* Client Portal Button */}
          <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105 active:scale-95 text-sm hidden md:block">
            {t('header.clientPortal')}
          </button>
        </div>
      </div>
    </header>
  );
}
