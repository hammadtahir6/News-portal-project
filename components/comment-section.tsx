'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Trash2 } from 'lucide-react';

interface Comment {
  id: string;
  author: string;
  content: string;
  date: string;
}

export default function CommentSection({ articleId }: { articleId: string }) {
  const t = useTranslations('Comments');
  const [comments, setComments] = useState<Comment[]>([]);
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) return;

    const newComment: Comment = {
      id: Math.random().toString(36).substring(7),
      author: author.trim(),
      content: content.trim(),
      date: new Date().toISOString()
    };

    setComments(prev => [...prev, newComment]);
    setAuthor('');
    setContent('');
  };

  const handleDeleteComment = (id: string) => {
    setComments(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="mt-12 pt-12 border-t border-gray-200">
      <h3 className="text-2xl font-serif font-bold text-[#0F172A] mb-8">{t('title')}</h3>
      
      <form onSubmit={handlePostComment} className="mb-10 space-y-4">
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder={t('placeholderName')}
          className="w-full p-3 border border-gray-300 focus:border-[#E11D48] focus:ring-0 outline-none transition-colors"
          required
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={t('placeholderComment')}
          className="w-full p-3 border border-gray-300 focus:border-[#E11D48] focus:ring-0 outline-none transition-colors min-h-[100px] resize-y"
          required
        />
        <button
          type="submit"
          className="px-6 py-3 bg-[#0F172A] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-[#E11D48] transition-colors"
        >
          {t('post')}
        </button>
      </form>

      <div className="space-y-6">
        {comments.length === 0 ? (
          <p className="text-gray-500 italic">{t('noComments')}</p>
        ) : (
          comments.map(comment => (
            <div key={comment.id} className="p-4 bg-gray-50 border border-gray-100 flex flex-col gap-2 relative group">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-[#0F172A]">{comment.author}</h4>
                  <span className="text-xs text-gray-400">
                    {new Date(comment.date).toLocaleDateString()}
                  </span>
                </div>
                <button
                  onClick={() => handleDeleteComment(comment.id)}
                  className="text-gray-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                  aria-label={t('delete')}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-gray-700 whitespace-pre-wrap">{comment.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
