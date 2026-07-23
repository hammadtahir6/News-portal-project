'use client';

import { Share2, Twitter, Facebook, Link as LinkIcon, Check } from 'lucide-react';
import { useState } from 'react';
import { useTranslations } from 'next-intl';

export default function ArticleShareButton({ title, url }: { title: string, url: string }) {
  const t = useTranslations('Article');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const shareText = encodeURIComponent(title);
  const shareUrl = encodeURIComponent(url);

  return (
    <div className="flex items-center gap-4 py-6 border-t border-b border-gray-100 my-8">
      <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
        <Share2 className="w-4 h-4" />
        {t('share')}
      </span>
      <div className="flex gap-2">
        <a 
          href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 text-gray-400 hover:text-[#1DA1F2] hover:bg-[#1DA1F2]/10 rounded-full transition-colors"
          aria-label="Share on Twitter"
        >
          <Twitter className="w-5 h-5" />
        </a>
        <a 
          href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 text-gray-400 hover:text-[#4267B2] hover:bg-[#4267B2]/10 rounded-full transition-colors"
          aria-label="Share on Facebook"
        >
          <Facebook className="w-5 h-5" />
        </a>
        <button 
          onClick={handleCopy}
          className="p-2 text-gray-400 hover:text-[#0F172A] hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Copy link"
        >
          {copied ? <Check className="w-5 h-5 text-green-500" /> : <LinkIcon className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
}
