import {useTranslations} from 'next-intl';
import Link from 'next/link';

export default function Footer({ locale }: { locale?: string }) {
  const t = useTranslations('Footer');
  const basePath = locale ? `/${locale}` : '/';

  return (
    <footer className="bg-white border-t border-gray-200 py-4 px-4 sm:px-8 mt-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <span className="text-[10px] font-bold uppercase tracking-tighter bg-[#0F172A] text-white px-2 py-0.5 whitespace-nowrap">Live</span>
          <div className="overflow-hidden w-full md:w-[400px] lg:w-[500px]">
            <div className="whitespace-nowrap text-[12px] text-gray-500">
              NASD: +1.24% • BTC: $64,212 • GOLD: $2,654.20 • Brent Crude: $78.45 • USD/EUR: 0.92
            </div>
          </div>
        </div>
        
        <div className="flex gap-4 text-[11px] font-bold uppercase tracking-widest text-gray-500">
          <Link href={basePath} className="hover:text-[#E11D48] transition-colors">{t('about')}</Link>
          <Link href={basePath} className="hover:text-[#E11D48] transition-colors">{t('contact')}</Link>
          <Link href={basePath} className="hover:text-[#E11D48] transition-colors">{t('terms')}</Link>
        </div>

        <div className="text-[11px] text-gray-400 text-center md:text-end">
          &copy; {new Date().getFullYear()} GlobalNews. {t('rights')}
        </div>
      </div>
    </footer>
  );
}
