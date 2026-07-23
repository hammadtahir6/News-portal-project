'use client';

import {useTranslations} from 'next-intl';
import {useState} from 'react';

export default function NewsletterSignup() {
  const t = useTranslations('Newsletter');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div className="bg-[#0F172A] text-white p-8 sm:p-12 mt-12 flex flex-col md:flex-row items-center justify-between gap-8 border-t-4 border-[#E11D48]">
      <div className="flex-1">
        <h3 className="text-2xl font-serif font-bold mb-2">{t('title')}</h3>
        <p className="text-gray-400 text-sm">{t('description')}</p>
      </div>
      {subscribed ? (
        <div className="text-[#E11D48] font-bold">Subscribed!</div>
      ) : (
        <form 
          className="flex w-full md:w-auto gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            setSubscribed(true);
          }}
        >
          <input 
            type="email" 
            required
            placeholder={t('placeholder')}
            className="flex-1 md:w-64 px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#E11D48] transition-colors"
          />
          <button 
            type="submit"
            className="px-6 py-3 bg-[#E11D48] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-[#0F172A] transition-colors whitespace-nowrap"
          >
            {t('button')}
          </button>
        </form>
      )}
    </div>
  );
}
