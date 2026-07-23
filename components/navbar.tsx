'use client';

import {useTranslations} from 'next-intl';
import {usePathname} from '@/i18n/routing';
import Link from 'next/link';
import LanguageSwitcher from './language-switcher';
import { Menu, Search, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar({ locale }: { locale: string }) {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: `/${locale}/category/world`, label: t('world') },
    { href: `/${locale}/category/business`, label: t('business') },
    { href: `/${locale}/category/technology`, label: t('technology') },
    { href: `/${locale}/category/sports`, label: t('sports') },
    { href: `/${locale}/category/entertainment`, label: t('entertainment') },
  ];

  return (
    <div className="flex flex-col w-full sticky top-0 z-50">
      {/* TOP UTILITY BAR (Global Context) */}
      <header className="bg-[#0F172A] text-white px-4 sm:px-8 py-2 flex justify-between items-center text-[11px] uppercase tracking-widest font-medium border-b border-white/10">
        <div className="hidden sm:flex gap-6">
          <span suppressHydrationWarning>{new Date().toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
          <span className="text-[#E11D48] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48] animate-pulse"></span> Breaking News
          </span>
        </div>
        <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex items-center gap-3 sm:border-e sm:border-white/20 sm:pe-6">
            <span className="opacity-60 hidden sm:inline">Edition:</span>
            <span className="hover:text-[#E11D48] cursor-pointer transition-colors">International</span>
          </div>
          <div className="flex gap-4 items-center">
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* BRANDING & NAVIGATION */}
      <nav className="px-4 sm:px-8 py-4 sm:py-6 border-b border-gray-200 flex flex-col items-center gap-4 sm:gap-6 bg-white shadow-sm">
        <div className="w-full flex justify-between items-center md:justify-center relative">
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-[#0F172A] hover:text-[#E11D48] focus:outline-none">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          
          <Link href={`/${locale}`} className="text-4xl sm:text-6xl font-black tracking-tighter leading-none font-serif italic text-[#0F172A] select-none hover:opacity-90 transition-opacity">
            Global<span className="text-[#E11D48]">News</span>
          </Link>
          
          <Link href="/search" className="md:hidden text-[#0F172A] hover:text-[#E11D48] transition-colors" aria-label={t('search')}>
            <Search className="w-5 h-5" />
          </Link>
          
          <div className="hidden md:block absolute end-0 top-1/2 -translate-y-1/2">
            <Link href="/search" className="text-[#0F172A] hover:text-[#E11D48] transition-colors" aria-label={t('search')}>
              <Search className="w-5 h-5" />
            </Link>
          </div>
        </div>
        
        <div className="hidden md:flex gap-10 text-[13px] font-bold uppercase tracking-wide border-t border-gray-100 pt-4 w-full justify-center">
          <Link 
            href={`/${locale}`}
            className={`transition-colors relative ${pathname === '/' ? 'text-[#E11D48]' : 'text-[#0F172A] hover:text-[#E11D48]'}`}
          >
            {t('home')}
            {pathname === '/' && (
              <div
                className="absolute -bottom-[21px] start-0 end-0 h-0.5 bg-[#E11D48]"
              />
            )}
          </Link>
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.href} 
                href={link.href}
                className={`transition-colors relative ${isActive ? 'text-[#E11D48]' : 'text-[#0F172A] hover:text-[#E11D48]'}`}
              >
                {link.label}
                {isActive && (
                  <div
                    className="absolute -bottom-[21px] start-0 end-0 h-0.5 bg-[#E11D48]"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* MOBILE MENU */}
      {isOpen && (
          <div 
            className="md:hidden bg-white overflow-hidden border-b border-gray-200"
          >
            <div className="px-4 py-4 flex flex-col gap-4 text-[13px] font-bold uppercase tracking-wide">
              <div onClick={() => setIsOpen(false)}>
                <Link 
                  href={`/${locale}`}
                  className={`${pathname === '/' ? 'text-[#E11D48]' : 'text-[#0F172A]'}`}
                >
                  {t('home')}
                </Link>
              </div>
              {links.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <div key={link.href} onClick={() => setIsOpen(false)}>
                    <Link 
                      href={link.href}
                      className={`${isActive ? 'text-[#E11D48]' : 'text-[#0F172A]'}`}
                    >
                      {link.label}
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
      )}
    </div>
  );
}
