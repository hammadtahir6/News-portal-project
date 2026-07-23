import {getTranslations, setRequestLocale} from 'next-intl/server';
import {articles} from '@/data/articles';
import ArticleCard from '@/components/article-card';

export default async function HomePage({ params }: { params: Promise<{locale: string}> }) {
  const resolvedParams = await params;
  const {locale} = resolvedParams;
  setRequestLocale(locale);

  const t = await getTranslations('HomePage');

  const featuredArticle = articles[0];
  const secondaryArticle = articles[1];
  const latestArticles = articles.slice(2);

  return (
    <div className="flex flex-col lg:flex-row gap-0 border border-gray-200 bg-white">
      {/* FEATURED STORY */}
      <section className="w-full lg:w-3/5 lg:border-e border-gray-200 p-6 sm:p-8 flex flex-col">
        <h2 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-6">{t('featured')}</h2>
        <ArticleCard article={featuredArticle} locale={locale} featured={true} />
      </section>

      {/* RIGHT COL: SECONDARY & LATEST */}
      <section className="w-full lg:w-2/5 flex flex-col">
        {/* SECONDARY STORY (Highlighted like the RTL preview in the design) */}
        {secondaryArticle && (
          <div className="flex-1 p-6 sm:p-8 bg-[#F3F4F6] border-t lg:border-t-0 border-b border-gray-200">
            <ArticleCard article={secondaryArticle} locale={locale} featured={false} highlighted={true} />
          </div>
        )}

        {/* LATEST LIST */}
        <div className="flex-1 p-6 sm:p-8 flex flex-col gap-6 bg-white">
          <h4 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-2">{t('latest')}</h4>
          {latestArticles.map((article) => (
            <ArticleCard key={article.id} article={article} locale={locale} compact={true} />
          ))}
        </div>
      </section>
    </div>
  );
}
