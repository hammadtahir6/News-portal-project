import {ArticleData} from '@/data/articles';
import {useTranslations} from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';

interface ArticleCardProps {
  article: ArticleData;
  locale: string;
  featured?: boolean;
  compact?: boolean;
  highlighted?: boolean;
}

export default function ArticleCard({ article, locale, featured = false, compact = false, highlighted = false }: ArticleCardProps) {
  const t = useTranslations('Article');
  const content = article.content[locale] || article.content['en'];

  if (compact) {
    return (
      <Link href={`/${locale}/article/${article.slug}`} className="group cursor-pointer block">
        <h5 className="text-[15px] font-bold group-hover:text-[#E11D48] transition-colors mb-1 font-serif leading-snug">
          {content.title}
        </h5>
        <p className="text-[12px] text-gray-500" suppressHydrationWarning>
          {new Date(article.publishedDate).toLocaleDateString(locale)} • {article.category}
        </p>
      </Link>
    );
  }

  if (highlighted) {
    return (
      <div className="flex flex-col h-full">
        <div className="mb-4 flex items-center gap-3">
          <span className="bg-black text-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">{article.category}</span>
          <span className="text-gray-400 text-[12px]">{article.readingTime} {t('minRead')}</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold leading-tight font-serif mb-4 hover:text-[#E11D48] transition-colors">
          <Link href={`/${locale}/article/${article.slug}`}>{content.title}</Link>
        </h3>
        <p className="text-md text-gray-600 leading-relaxed line-clamp-3 mb-4 flex-1">
          {content.excerpt}
        </p>
        
        <div className="relative h-48 w-full overflow-hidden rounded mb-4">
          <Image 
            src={article.coverImage} 
            alt={content.title}
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <Link href={`/${locale}/article/${article.slug}`} className="inline-block mt-auto text-[#E11D48] text-sm font-bold border-b-2 border-[#E11D48] pb-0.5 self-start hover:opacity-80 transition-opacity">
          {t('back') === 'Back' ? 'Read More' : 'اقرأ المزيد'} 
        </Link>
      </div>
    );
  }

  // Featured or Standard Card (if neither compact nor highlighted, but let's assume it's featured if we reach here, or standard if in a grid)
  if (featured) {
    return (
      <div className="flex flex-col h-full">
        <div className="mb-4 flex items-center gap-3">
          <span className="bg-[#E11D48] text-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">{article.category}</span>
          <span className="text-gray-400 text-[12px]">{article.readingTime} {t('minRead')} • {t('by')} {article.author}</span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-bold leading-[0.95] tracking-tight mb-6 font-serif hover:text-[#E11D48] transition-colors">
          <Link href={`/${locale}/article/${article.slug}`}>{content.title}</Link>
        </h2>
        <p className="text-lg text-gray-600 leading-relaxed font-light mb-8">
          {content.excerpt}
        </p>
        <div className="mt-auto flex flex-col sm:flex-row items-end gap-6 border-t border-gray-100 pt-6">
          <div className="flex-1 w-full">
            <p className="text-[11px] uppercase tracking-widest text-gray-400 font-semibold mb-2">Featured Visual</p>
            <Link href={`/${locale}/article/${article.slug}`} className="block relative h-48 sm:h-64 bg-gray-50 border border-gray-200 rounded overflow-hidden group">
              <Image 
                src={article.coverImage} 
                alt={content.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Fallback for standard grid layout (e.g., category pages)
  return (
    <Link href={`/${locale}/article/${article.slug}`} className="group flex flex-col bg-white overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100">
      <div className="relative h-48 w-full overflow-hidden">
        <Image 
          src={article.coverImage} 
          alt={content.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 start-4">
          <span className="inline-block px-2 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-wider">
            {article.category}
          </span>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#E11D48] transition-colors leading-snug font-serif">
          {content.title}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-1">
          {content.excerpt}
        </p>
        <div className="flex items-center text-gray-400 text-xs mt-auto pt-4 border-t border-gray-100">
          <span suppressHydrationWarning>{new Date(article.publishedDate).toLocaleDateString(locale)}</span>
          <span className="mx-2">•</span>
          <span>{article.readingTime} {t('minRead')}</span>
        </div>
      </div>
    </Link>
  );
}
