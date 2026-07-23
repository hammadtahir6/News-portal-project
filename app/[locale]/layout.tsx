import {NextIntlClientProvider} from 'next-intl';
import {getMessages, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import NewsletterSignup from '@/components/newsletter-signup';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export const metadata = {
  title: 'Global News | i18n Portal',
  description: 'A multi-language i18n news portal supporting LTR and RTL.',
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const resolvedParams = await params;
  const {locale} = resolvedParams;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <Navbar locale={locale} />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <NewsletterSignup />
      </div>
      <Footer locale={locale} />
    </NextIntlClientProvider>
  );
}
