import {articles} from '@/data/articles';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {routing} from '@/i18n/routing';
import {notFound} from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ArticleCard from '@/components/article-card';
import ReadingProgressBar from '@/components/reading-progress-bar';
import ArticleShareButton from '@/components/article-share-button';
import AuthorBio from '@/components/author-bio';
import CommentSection from '@/components/comment-section';

export function generateStaticParams() {
  const params: any[] = [];
  routing.locales.forEach((locale) => {
    articles.forEach((article) => {
      params.push({ locale, slug: article.slug });
    });
  });
  return params;
}

export default async function ArticlePage({ params }: { params: Promise<{locale: string, slug: string}> }) {
  const resolvedParams = await params;
  const {locale, slug} = resolvedParams;
  setRequestLocale(locale);

  const article = articles.find(a => a.slug === slug);
  if (!article) notFound();

  const content = article.content[locale] || article.content['en'];
  const t = await getTranslations('Article');
  
  const relatedArticles = articles.filter(a => a.category === article.category && a.id !== article.id).slice(0, 3);
  const isRtl = locale === 'ar' || locale === 'ur';

  return (
    <>
      <ReadingProgressBar />
      <article className="max-w-4xl mx-auto px-4 bg-white border border-gray-200 p-8 sm:p-12 my-8 shadow-sm">
        <Link href={`/${locale}`} className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gray-400 hover:text-[#E11D48] mb-12 transition-colors">
          {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
          {t('back')}
        </Link>

      <header className="mb-12 border-b border-gray-100 pb-8">
        <div className="flex items-center gap-4 mb-6">
          <span className="inline-block px-2 py-0.5 bg-[#0F172A] text-white text-[10px] font-bold uppercase tracking-widest">
            {article.category}
          </span>
          <span className="text-gray-400 text-[12px]">{article.readingTime} {t('minRead')}</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-[#0F172A] mb-8 leading-[1.05] tracking-tight font-serif">
          {content.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-4 text-gray-500 text-[12px] uppercase tracking-widest font-semibold">
          <span className="text-[#0F172A]">{t('by')} {article.author}</span>
          <span className="opacity-40">•</span>
          <span suppressHydrationWarning>{new Date(article.publishedDate).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </header>

      <div className="relative w-full aspect-video overflow-hidden mb-12 border border-gray-200 bg-gray-50">
        <Image 
          src={article.coverImage} 
          alt={content.title}
          fill
          className="object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="prose prose-lg max-w-none mb-24 prose-headings:font-bold prose-headings:font-serif prose-p:leading-relaxed prose-p:text-gray-700 prose-p:font-light prose-a:text-[#E11D48] prose-a:font-semibold hover:prose-a:opacity-80">
        <p className="text-2xl text-gray-600 leading-relaxed font-light mb-8 italic border-s-4 border-[#E11D48] ps-6">
          {content.excerpt}
        </p>
        
        {content.body.map((paragraph, idx) => (
          <p key={idx} className="mb-8 text-[#1A1A1A] text-lg sm:text-xl leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Share & Bio */}
      <ArticleShareButton title={content.title} url={`https://globalnews.com/${locale}/article/${slug}`} />
      <AuthorBio author={article.author} />

      <CommentSection articleId={article.id} />

      {relatedArticles.length > 0 && (
        <section className="border-t border-gray-200 pt-16">
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-8">{t('relatedArticles')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedArticles.map((a) => (
              <ArticleCard key={a.id} article={a} locale={locale} compact={true} />
            ))}
          </div>
        </section>
      )}
    </article>
    </>
  );
}
