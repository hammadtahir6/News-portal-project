'use client';

import {useLocale} from 'next-intl';
import {useRouter, usePathname} from '@/i18n/routing';
import {useTransition} from 'react';

const locales = [
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'عربي' },
  { code: 'ur', label: 'اردو' },
  { code: 'fr', label: 'FR' }
];

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const onSelectChange = (nextLocale: string) => {
    startTransition(() => {
      router.replace(pathname, {locale: nextLocale});
    });
  };

  return (
    <div className="flex gap-4 items-center">
      {locales.map((l) => {
        const isActive = l.code === locale;
        return (
          <button
            key={l.code}
            onClick={() => onSelectChange(l.code)}
            disabled={isPending || isActive}
            className={
              isActive 
                ? "text-[#E11D48] font-bold underline underline-offset-4" 
                : "opacity-60 hover:opacity-100 transition-opacity disabled:opacity-30"
            }
            dir={l.code === 'ar' || l.code === 'ur' ? 'rtl' : 'ltr'}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
