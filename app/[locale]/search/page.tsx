import SearchClient from '@/components/search-client';
import {setRequestLocale} from 'next-intl/server';

export default async function SearchPage({ params }: { params: Promise<{locale: string}> }) {
  const resolvedParams = await params;
  const {locale} = resolvedParams;
  setRequestLocale(locale);

  return <SearchClient locale={locale} />;
}
