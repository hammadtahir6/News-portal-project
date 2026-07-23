import {getTranslations, setRequestLocale} from 'next-intl/server';
import {articles} from '@/data/articles';
import ArticleCard from '@/components/article-card';
import {routing} from '@/i18n/routing';
import {notFound} from 'next/navigation';

export function generateStaticParams() {
  const categories = ['world', 'business', 'technology', 'sports', 'entertainment'];
  const params: any[] = [];
  routing.locales.forEach((locale) => {
    categories.forEach((slug) => {
      params.push({ locale, slug });
    });
  });
  return params;
}

export default async function CategoryPage({ params }: { params: Promise<{locale: string, slug: string}> }) {
  const resolvedParams = await params;
  const {locale, slug} = resolvedParams;
  setRequestLocale(locale);

  const tNav = await getTranslations('Navigation');
  const tSearch = await getTranslations('Search');

  const categoryArticles = articles.filter(a => a.category === slug);
  const title = tNav(slug as any) || slug;

  if (categoryArticles.length === 0) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">{title}</h1>
        <p className="text-slate-500">{tSearch('noResults')} {title}</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="border-b border-gray-200 pb-8 text-center pt-8">
        <h1 className="text-5xl md:text-6xl font-bold capitalize font-serif text-[#0F172A] mb-4">{title}</h1>
        <div className="w-16 h-1 bg-[#E11D48] mx-auto"></div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {categoryArticles.map((article) => (
          <ArticleCard key={article.id} article={article} locale={locale} />
        ))}
      </div>
    </div>
  );
}
