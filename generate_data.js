const fs = require('fs');

const categories = ['world', 'business', 'technology', 'sports', 'entertainment'];
let articles = [];

let idCounter = 1;

for (const cat of categories) {
  for (let i = 1; i <= 12; i++) {
    const id = idCounter++;
    const num = String(i).padStart(2, '0');
    
    articles.push({
      id: id.toString(),
      slug: `${cat}-news-${num}-2024`,
      category: cat,
      author: `Author ${num}`,
      publishedDate: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
      coverImage: `https://picsum.photos/seed/${cat}${num}/1200/600`,
      readingTime: Math.floor(Math.random() * 5) + 3,
      content: {
        en: {
          title: `Breaking: Major Event in ${cat.charAt(0).toUpperCase() + cat.slice(1)} ${num}`,
          excerpt: `This is an excerpt for a major news event in the ${cat} category. It provides a brief overview of the incident.`,
          body: [
            `This is the first paragraph of the news article for ${cat}. It discusses the main points of the event in detail.`,
            `The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.`,
            `Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this ${cat} topic.`
          ]
        },
        ar: {
          title: `عاجل: حدث رئيسي في ${cat} ${num}`,
          excerpt: `هذا مقتطف لحدث إخباري رئيسي في فئة ${cat}. يقدم لمحة موجزة عن الحادث.`,
          body: [
            `هذه هي الفقرة الأولى من المقال الإخباري لـ ${cat}. يناقش النقاط الرئيسية للحدث بالتفصيل.`,
            `توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.`,
            `أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع ${cat} هذا.`
          ]
        },
        ur: {
          title: `بریکنگ: ${cat} ${num} میں اہم واقعہ`,
          excerpt: `یہ ${cat} کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔`,
          body: [
            `یہ ${cat} کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔`,
            `دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔`,
            `آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس ${cat} موضوع کے حوالے سے کیا توقع کی جائے۔`
          ]
        },
        fr: {
          title: `Flash : Événement majeur dans ${cat} ${num}`,
          excerpt: `Ceci est un extrait d'un événement d'actualité majeur dans la catégorie ${cat}. Il fournit un bref aperçu de l'incident.`,
          body: [
            `Ceci est le premier paragraphe de l'article de presse pour ${cat}. Il discute en détail des principaux points de l'événement.`,
            `Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.`,
            `Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de ${cat}.`
          ]
        }
      }
    });
  }
}

// shuffle the articles array
for (let i = articles.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [articles[i], articles[j]] = [articles[j], articles[i]];
}

const fileContent = `export interface ArticleData {
  id: string;
  slug: string;
  category: string;
  author: string;
  publishedDate: string;
  coverImage: string;
  readingTime: number;
  content: {
    [locale: string]: {
      title: string;
      excerpt: string;
      body: string[];
    }
  }
}

export const articles: ArticleData[] = ${JSON.stringify(articles, null, 2)};
`;

fs.writeFileSync('data/articles.ts', fileContent);
