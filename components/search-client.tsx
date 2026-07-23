'use client';

import {useTranslations} from 'next-intl';
import {useState} from 'react';
import {articles} from '@/data/articles';
import ArticleCard from '@/components/article-card';
import {Search as SearchIcon} from 'lucide-react';

export default function SearchClient({ locale }: { locale: string }) {
  const t = useTranslations('Search');
  
  const [query, setQuery] = useState('');
  let results = articles;

  if (query.trim()) {
    const lowerQuery = query.toLowerCase();
    results = articles.filter(article => {
      const content = article.content[locale] || article.content['en'];
      return (
        content.title.toLowerCase().includes(lowerQuery) ||
        content.excerpt.toLowerCase().includes(lowerQuery) ||
        article.category.toLowerCase().includes(lowerQuery)
      );
    });
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-8">
      <div className="relative">
        <div className="absolute inset-y-0 start-0 flex items-center ps-6 pointer-events-none">
          <SearchIcon className="w-6 h-6 text-gray-400" />
        </div>
        <input
          type="search"
          className="block w-full p-6 ps-16 text-2xl font-serif text-[#0F172A] bg-white border border-gray-300 focus:ring-0 focus:border-[#E11D48] shadow-sm transition-colors outline-none"
          placeholder={t('placeholder')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {query.trim() && (
        <h2 className="text-[13px] uppercase tracking-widest font-bold text-gray-500">
          {results.length > 0 ? (
            <span>{t('resultsFor')} <strong className="text-[#E11D48]">&quot;{query}&quot;</strong></span>
          ) : (
            <span>{t('noResults')} <strong className="text-[#E11D48]">&quot;{query}&quot;</strong></span>
          )}
        </h2>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {results.map((article) => (
          <ArticleCard key={article.id} article={article} locale={locale} />
        ))}
      </div>
    </div>
  );
}
