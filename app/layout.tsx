import { getLocale } from 'next-intl/server';
import { Inter, Noto_Sans_Arabic, Noto_Nastaliq_Urdu, Playfair_Display } from 'next/font/google';
import './globals.css';
import { routing } from '@/i18n/routing';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });
const notoSansArabic = Noto_Sans_Arabic({ subsets: ['arabic'], variable: '--font-noto-arabic' });
const notoNastaliqUrdu = Noto_Nastaliq_Urdu({ subsets: ['arabic'], variable: '--font-noto-urdu', weight: ['400', '700'] });

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  let locale = 'en';
  try {
    const requestedLocale = await getLocale();
    if (requestedLocale) {
      locale = requestedLocale;
    }
  } catch (e) {
    // Fallback to default locale on 404
    locale = routing.defaultLocale;
  }

  const dir = locale === 'ar' || locale === 'ur' ? 'rtl' : 'ltr';
  
  let fontClass = `${inter.variable} ${playfair.variable} font-sans`;
  if (locale === 'ar') fontClass = `${notoSansArabic.variable} ${playfair.variable} font-sans`;
  if (locale === 'ur') fontClass = `${notoNastaliqUrdu.variable} ${playfair.variable} font-sans`;

  return (
    <html lang={locale} dir={dir} className={fontClass}>
      <body className="bg-[#FCFBF9] text-[#1A1A1A] antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
