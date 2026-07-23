import { useTranslations } from 'next-intl';

interface AuthorBioProps {
  author: string;
}

export default function AuthorBio({ author }: AuthorBioProps) {
  const t = useTranslations('Article');

  return (
    <div className="bg-[#F3F4F6] p-6 sm:p-8 flex items-start gap-6 my-8 border-l-4 border-[#E11D48]">
      <div className="w-16 h-16 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center text-gray-400 font-serif text-2xl overflow-hidden relative">
        {/* Placeholder avatar, using initials */}
        {author.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
      </div>
      <div>
        <h4 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1">{t('aboutAuthor')}</h4>
        <h3 className="text-xl font-bold font-serif text-[#0F172A] mb-2">{author}</h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          {author} is a senior correspondent covering global geopolitics and economics for The Chronicle. Based in London, they have reported from over 40 countries, bringing in-depth analysis to emerging global trends.
        </p>
      </div>
    </div>
  );
}
