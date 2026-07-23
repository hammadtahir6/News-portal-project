export interface ArticleData {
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

export const articles: ArticleData[] = [
  {
    "id": "40",
    "slug": "sports-news-04-2024",
    "category": "sports",
    "author": "Author 04",
    "publishedDate": "2026-07-01T11:56:57.794Z",
    "coverImage": "https://picsum.photos/seed/sports04/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Sports 04",
        "excerpt": "This is an excerpt for a major news event in the sports category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for sports. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this sports topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في sports 04",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة sports. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ sports. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع sports هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: sports 04 میں اہم واقعہ",
        "excerpt": "یہ sports کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ sports کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس sports موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans sports 04",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie sports. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour sports. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de sports."
        ]
      }
    }
  },
  {
    "id": "60",
    "slug": "entertainment-news-12-2024",
    "category": "entertainment",
    "author": "Author 12",
    "publishedDate": "2026-05-01T20:49:35.123Z",
    "coverImage": "https://picsum.photos/seed/entertainment12/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Entertainment 12",
        "excerpt": "This is an excerpt for a major news event in the entertainment category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for entertainment. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this entertainment topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في entertainment 12",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة entertainment. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ entertainment. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع entertainment هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: entertainment 12 میں اہم واقعہ",
        "excerpt": "یہ entertainment کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ entertainment کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس entertainment موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans entertainment 12",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie entertainment. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour entertainment. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de entertainment."
        ]
      }
    }
  },
  {
    "id": "30",
    "slug": "technology-news-06-2024",
    "category": "technology",
    "author": "Author 06",
    "publishedDate": "2026-05-25T14:21:47.395Z",
    "coverImage": "https://picsum.photos/seed/technology06/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Technology 06",
        "excerpt": "This is an excerpt for a major news event in the technology category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for technology. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this technology topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في technology 06",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة technology. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ technology. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع technology هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: technology 06 میں اہم واقعہ",
        "excerpt": "یہ technology کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ technology کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس technology موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans technology 06",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie technology. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour technology. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de technology."
        ]
      }
    }
  },
  {
    "id": "16",
    "slug": "business-news-04-2024",
    "category": "business",
    "author": "Author 04",
    "publishedDate": "2026-07-16T20:41:51.827Z",
    "coverImage": "https://picsum.photos/seed/business04/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Business 04",
        "excerpt": "This is an excerpt for a major news event in the business category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for business. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this business topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في business 04",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة business. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ business. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع business هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: business 04 میں اہم واقعہ",
        "excerpt": "یہ business کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ business کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس business موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans business 04",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie business. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour business. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de business."
        ]
      }
    }
  },
  {
    "id": "28",
    "slug": "technology-news-04-2024",
    "category": "technology",
    "author": "Author 04",
    "publishedDate": "2026-04-30T08:36:42.487Z",
    "coverImage": "https://picsum.photos/seed/technology04/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Technology 04",
        "excerpt": "This is an excerpt for a major news event in the technology category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for technology. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this technology topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في technology 04",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة technology. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ technology. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع technology هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: technology 04 میں اہم واقعہ",
        "excerpt": "یہ technology کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ technology کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس technology موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans technology 04",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie technology. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour technology. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de technology."
        ]
      }
    }
  },
  {
    "id": "54",
    "slug": "entertainment-news-06-2024",
    "category": "entertainment",
    "author": "Author 06",
    "publishedDate": "2026-05-09T20:49:04.517Z",
    "coverImage": "https://picsum.photos/seed/entertainment06/1200/600",
    "readingTime": 6,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Entertainment 06",
        "excerpt": "This is an excerpt for a major news event in the entertainment category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for entertainment. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this entertainment topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في entertainment 06",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة entertainment. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ entertainment. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع entertainment هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: entertainment 06 میں اہم واقعہ",
        "excerpt": "یہ entertainment کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ entertainment کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس entertainment موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans entertainment 06",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie entertainment. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour entertainment. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de entertainment."
        ]
      }
    }
  },
  {
    "id": "18",
    "slug": "business-news-06-2024",
    "category": "business",
    "author": "Author 06",
    "publishedDate": "2026-05-31T13:17:18.499Z",
    "coverImage": "https://picsum.photos/seed/business06/1200/600",
    "readingTime": 4,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Business 06",
        "excerpt": "This is an excerpt for a major news event in the business category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for business. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this business topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في business 06",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة business. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ business. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع business هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: business 06 میں اہم واقعہ",
        "excerpt": "یہ business کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ business کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس business موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans business 06",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie business. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour business. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de business."
        ]
      }
    }
  },
  {
    "id": "31",
    "slug": "technology-news-07-2024",
    "category": "technology",
    "author": "Author 07",
    "publishedDate": "2026-05-14T09:16:43.885Z",
    "coverImage": "https://picsum.photos/seed/technology07/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Technology 07",
        "excerpt": "This is an excerpt for a major news event in the technology category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for technology. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this technology topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في technology 07",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة technology. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ technology. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع technology هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: technology 07 میں اہم واقعہ",
        "excerpt": "یہ technology کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ technology کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس technology موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans technology 07",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie technology. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour technology. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de technology."
        ]
      }
    }
  },
  {
    "id": "52",
    "slug": "entertainment-news-04-2024",
    "category": "entertainment",
    "author": "Author 04",
    "publishedDate": "2026-06-29T00:48:12.121Z",
    "coverImage": "https://picsum.photos/seed/entertainment04/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Entertainment 04",
        "excerpt": "This is an excerpt for a major news event in the entertainment category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for entertainment. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this entertainment topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في entertainment 04",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة entertainment. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ entertainment. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع entertainment هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: entertainment 04 میں اہم واقعہ",
        "excerpt": "یہ entertainment کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ entertainment کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس entertainment موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans entertainment 04",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie entertainment. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour entertainment. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de entertainment."
        ]
      }
    }
  },
  {
    "id": "51",
    "slug": "entertainment-news-03-2024",
    "category": "entertainment",
    "author": "Author 03",
    "publishedDate": "2026-06-12T15:30:39.867Z",
    "coverImage": "https://picsum.photos/seed/entertainment03/1200/600",
    "readingTime": 6,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Entertainment 03",
        "excerpt": "This is an excerpt for a major news event in the entertainment category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for entertainment. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this entertainment topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في entertainment 03",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة entertainment. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ entertainment. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع entertainment هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: entertainment 03 میں اہم واقعہ",
        "excerpt": "یہ entertainment کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ entertainment کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس entertainment موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans entertainment 03",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie entertainment. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour entertainment. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de entertainment."
        ]
      }
    }
  },
  {
    "id": "24",
    "slug": "business-news-12-2024",
    "category": "business",
    "author": "Author 12",
    "publishedDate": "2026-04-24T23:56:35.578Z",
    "coverImage": "https://picsum.photos/seed/business12/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Business 12",
        "excerpt": "This is an excerpt for a major news event in the business category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for business. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this business topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في business 12",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة business. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ business. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع business هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: business 12 میں اہم واقعہ",
        "excerpt": "یہ business کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ business کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس business موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans business 12",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie business. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour business. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de business."
        ]
      }
    }
  },
  {
    "id": "6",
    "slug": "world-news-06-2024",
    "category": "world",
    "author": "Author 06",
    "publishedDate": "2026-06-10T12:43:20.391Z",
    "coverImage": "https://picsum.photos/seed/world06/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in World 06",
        "excerpt": "This is an excerpt for a major news event in the world category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for world. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this world topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في world 06",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة world. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ world. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع world هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: world 06 میں اہم واقعہ",
        "excerpt": "یہ world کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ world کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس world موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans world 06",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie world. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour world. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de world."
        ]
      }
    }
  },
  {
    "id": "11",
    "slug": "world-news-11-2024",
    "category": "world",
    "author": "Author 11",
    "publishedDate": "2026-03-30T22:45:58.061Z",
    "coverImage": "https://picsum.photos/seed/world11/1200/600",
    "readingTime": 4,
    "content": {
      "en": {
        "title": "Breaking: Major Event in World 11",
        "excerpt": "This is an excerpt for a major news event in the world category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for world. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this world topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في world 11",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة world. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ world. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع world هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: world 11 میں اہم واقعہ",
        "excerpt": "یہ world کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ world کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس world موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans world 11",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie world. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour world. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de world."
        ]
      }
    }
  },
  {
    "id": "42",
    "slug": "sports-news-06-2024",
    "category": "sports",
    "author": "Author 06",
    "publishedDate": "2026-03-29T18:50:54.539Z",
    "coverImage": "https://picsum.photos/seed/sports06/1200/600",
    "readingTime": 7,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Sports 06",
        "excerpt": "This is an excerpt for a major news event in the sports category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for sports. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this sports topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في sports 06",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة sports. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ sports. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع sports هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: sports 06 میں اہم واقعہ",
        "excerpt": "یہ sports کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ sports کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس sports موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans sports 06",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie sports. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour sports. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de sports."
        ]
      }
    }
  },
  {
    "id": "45",
    "slug": "sports-news-09-2024",
    "category": "sports",
    "author": "Author 09",
    "publishedDate": "2026-05-18T12:43:51.880Z",
    "coverImage": "https://picsum.photos/seed/sports09/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Sports 09",
        "excerpt": "This is an excerpt for a major news event in the sports category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for sports. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this sports topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في sports 09",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة sports. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ sports. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع sports هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: sports 09 میں اہم واقعہ",
        "excerpt": "یہ sports کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ sports کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس sports موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans sports 09",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie sports. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour sports. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de sports."
        ]
      }
    }
  },
  {
    "id": "49",
    "slug": "entertainment-news-01-2024",
    "category": "entertainment",
    "author": "Author 01",
    "publishedDate": "2026-04-29T17:47:36.702Z",
    "coverImage": "https://picsum.photos/seed/entertainment01/1200/600",
    "readingTime": 4,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Entertainment 01",
        "excerpt": "This is an excerpt for a major news event in the entertainment category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for entertainment. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this entertainment topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في entertainment 01",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة entertainment. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ entertainment. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع entertainment هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: entertainment 01 میں اہم واقعہ",
        "excerpt": "یہ entertainment کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ entertainment کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس entertainment موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans entertainment 01",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie entertainment. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour entertainment. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de entertainment."
        ]
      }
    }
  },
  {
    "id": "23",
    "slug": "business-news-11-2024",
    "category": "business",
    "author": "Author 11",
    "publishedDate": "2026-04-28T18:11:21.477Z",
    "coverImage": "https://picsum.photos/seed/business11/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Business 11",
        "excerpt": "This is an excerpt for a major news event in the business category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for business. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this business topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في business 11",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة business. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ business. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع business هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: business 11 میں اہم واقعہ",
        "excerpt": "یہ business کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ business کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس business موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans business 11",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie business. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour business. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de business."
        ]
      }
    }
  },
  {
    "id": "46",
    "slug": "sports-news-10-2024",
    "category": "sports",
    "author": "Author 10",
    "publishedDate": "2026-05-23T08:05:01.924Z",
    "coverImage": "https://picsum.photos/seed/sports10/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Sports 10",
        "excerpt": "This is an excerpt for a major news event in the sports category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for sports. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this sports topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في sports 10",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة sports. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ sports. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع sports هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: sports 10 میں اہم واقعہ",
        "excerpt": "یہ sports کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ sports کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس sports موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans sports 10",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie sports. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour sports. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de sports."
        ]
      }
    }
  },
  {
    "id": "9",
    "slug": "world-news-09-2024",
    "category": "world",
    "author": "Author 09",
    "publishedDate": "2026-06-30T07:15:53.666Z",
    "coverImage": "https://picsum.photos/seed/world09/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in World 09",
        "excerpt": "This is an excerpt for a major news event in the world category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for world. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this world topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في world 09",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة world. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ world. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع world هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: world 09 میں اہم واقعہ",
        "excerpt": "یہ world کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ world کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس world موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans world 09",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie world. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour world. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de world."
        ]
      }
    }
  },
  {
    "id": "50",
    "slug": "entertainment-news-02-2024",
    "category": "entertainment",
    "author": "Author 02",
    "publishedDate": "2026-05-17T12:03:56.164Z",
    "coverImage": "https://picsum.photos/seed/entertainment02/1200/600",
    "readingTime": 4,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Entertainment 02",
        "excerpt": "This is an excerpt for a major news event in the entertainment category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for entertainment. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this entertainment topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في entertainment 02",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة entertainment. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ entertainment. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع entertainment هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: entertainment 02 میں اہم واقعہ",
        "excerpt": "یہ entertainment کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ entertainment کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس entertainment موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans entertainment 02",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie entertainment. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour entertainment. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de entertainment."
        ]
      }
    }
  },
  {
    "id": "35",
    "slug": "technology-news-11-2024",
    "category": "technology",
    "author": "Author 11",
    "publishedDate": "2026-05-31T17:58:52.551Z",
    "coverImage": "https://picsum.photos/seed/technology11/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Technology 11",
        "excerpt": "This is an excerpt for a major news event in the technology category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for technology. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this technology topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في technology 11",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة technology. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ technology. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع technology هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: technology 11 میں اہم واقعہ",
        "excerpt": "یہ technology کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ technology کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس technology موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans technology 11",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie technology. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour technology. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de technology."
        ]
      }
    }
  },
  {
    "id": "22",
    "slug": "business-news-10-2024",
    "category": "business",
    "author": "Author 10",
    "publishedDate": "2026-05-05T07:50:02.133Z",
    "coverImage": "https://picsum.photos/seed/business10/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Business 10",
        "excerpt": "This is an excerpt for a major news event in the business category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for business. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this business topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في business 10",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة business. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ business. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع business هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: business 10 میں اہم واقعہ",
        "excerpt": "یہ business کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ business کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس business موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans business 10",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie business. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour business. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de business."
        ]
      }
    }
  },
  {
    "id": "36",
    "slug": "technology-news-12-2024",
    "category": "technology",
    "author": "Author 12",
    "publishedDate": "2026-06-06T08:23:28.545Z",
    "coverImage": "https://picsum.photos/seed/technology12/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Technology 12",
        "excerpt": "This is an excerpt for a major news event in the technology category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for technology. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this technology topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في technology 12",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة technology. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ technology. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع technology هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: technology 12 میں اہم واقعہ",
        "excerpt": "یہ technology کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ technology کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس technology موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans technology 12",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie technology. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour technology. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de technology."
        ]
      }
    }
  },
  {
    "id": "48",
    "slug": "sports-news-12-2024",
    "category": "sports",
    "author": "Author 12",
    "publishedDate": "2026-03-27T07:09:37.478Z",
    "coverImage": "https://picsum.photos/seed/sports12/1200/600",
    "readingTime": 4,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Sports 12",
        "excerpt": "This is an excerpt for a major news event in the sports category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for sports. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this sports topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في sports 12",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة sports. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ sports. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع sports هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: sports 12 میں اہم واقعہ",
        "excerpt": "یہ sports کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ sports کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس sports موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans sports 12",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie sports. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour sports. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de sports."
        ]
      }
    }
  },
  {
    "id": "53",
    "slug": "entertainment-news-05-2024",
    "category": "entertainment",
    "author": "Author 05",
    "publishedDate": "2026-07-16T07:45:22.790Z",
    "coverImage": "https://picsum.photos/seed/entertainment05/1200/600",
    "readingTime": 4,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Entertainment 05",
        "excerpt": "This is an excerpt for a major news event in the entertainment category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for entertainment. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this entertainment topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في entertainment 05",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة entertainment. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ entertainment. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع entertainment هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: entertainment 05 میں اہم واقعہ",
        "excerpt": "یہ entertainment کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ entertainment کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس entertainment موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans entertainment 05",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie entertainment. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour entertainment. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de entertainment."
        ]
      }
    }
  },
  {
    "id": "27",
    "slug": "technology-news-03-2024",
    "category": "technology",
    "author": "Author 03",
    "publishedDate": "2026-03-29T18:47:26.530Z",
    "coverImage": "https://picsum.photos/seed/technology03/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Technology 03",
        "excerpt": "This is an excerpt for a major news event in the technology category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for technology. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this technology topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في technology 03",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة technology. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ technology. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع technology هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: technology 03 میں اہم واقعہ",
        "excerpt": "یہ technology کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ technology کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس technology موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans technology 03",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie technology. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour technology. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de technology."
        ]
      }
    }
  },
  {
    "id": "39",
    "slug": "sports-news-03-2024",
    "category": "sports",
    "author": "Author 03",
    "publishedDate": "2026-06-09T16:46:21.082Z",
    "coverImage": "https://picsum.photos/seed/sports03/1200/600",
    "readingTime": 7,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Sports 03",
        "excerpt": "This is an excerpt for a major news event in the sports category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for sports. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this sports topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في sports 03",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة sports. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ sports. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع sports هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: sports 03 میں اہم واقعہ",
        "excerpt": "یہ sports کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ sports کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس sports موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans sports 03",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie sports. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour sports. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de sports."
        ]
      }
    }
  },
  {
    "id": "55",
    "slug": "entertainment-news-07-2024",
    "category": "entertainment",
    "author": "Author 07",
    "publishedDate": "2026-06-03T11:43:37.112Z",
    "coverImage": "https://picsum.photos/seed/entertainment07/1200/600",
    "readingTime": 6,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Entertainment 07",
        "excerpt": "This is an excerpt for a major news event in the entertainment category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for entertainment. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this entertainment topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في entertainment 07",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة entertainment. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ entertainment. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع entertainment هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: entertainment 07 میں اہم واقعہ",
        "excerpt": "یہ entertainment کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ entertainment کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس entertainment موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans entertainment 07",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie entertainment. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour entertainment. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de entertainment."
        ]
      }
    }
  },
  {
    "id": "8",
    "slug": "world-news-08-2024",
    "category": "world",
    "author": "Author 08",
    "publishedDate": "2026-07-09T05:21:08.997Z",
    "coverImage": "https://picsum.photos/seed/world08/1200/600",
    "readingTime": 7,
    "content": {
      "en": {
        "title": "Breaking: Major Event in World 08",
        "excerpt": "This is an excerpt for a major news event in the world category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for world. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this world topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في world 08",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة world. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ world. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع world هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: world 08 میں اہم واقعہ",
        "excerpt": "یہ world کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ world کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس world موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans world 08",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie world. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour world. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de world."
        ]
      }
    }
  },
  {
    "id": "38",
    "slug": "sports-news-02-2024",
    "category": "sports",
    "author": "Author 02",
    "publishedDate": "2026-06-10T00:53:41.260Z",
    "coverImage": "https://picsum.photos/seed/sports02/1200/600",
    "readingTime": 7,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Sports 02",
        "excerpt": "This is an excerpt for a major news event in the sports category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for sports. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this sports topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في sports 02",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة sports. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ sports. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع sports هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: sports 02 میں اہم واقعہ",
        "excerpt": "یہ sports کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ sports کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس sports موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans sports 02",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie sports. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour sports. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de sports."
        ]
      }
    }
  },
  {
    "id": "41",
    "slug": "sports-news-05-2024",
    "category": "sports",
    "author": "Author 05",
    "publishedDate": "2026-05-24T12:11:20.038Z",
    "coverImage": "https://picsum.photos/seed/sports05/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Sports 05",
        "excerpt": "This is an excerpt for a major news event in the sports category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for sports. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this sports topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في sports 05",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة sports. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ sports. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع sports هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: sports 05 میں اہم واقعہ",
        "excerpt": "یہ sports کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ sports کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس sports موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans sports 05",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie sports. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour sports. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de sports."
        ]
      }
    }
  },
  {
    "id": "44",
    "slug": "sports-news-08-2024",
    "category": "sports",
    "author": "Author 08",
    "publishedDate": "2026-05-01T03:55:00.829Z",
    "coverImage": "https://picsum.photos/seed/sports08/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Sports 08",
        "excerpt": "This is an excerpt for a major news event in the sports category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for sports. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this sports topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في sports 08",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة sports. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ sports. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع sports هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: sports 08 میں اہم واقعہ",
        "excerpt": "یہ sports کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ sports کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس sports موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans sports 08",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie sports. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour sports. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de sports."
        ]
      }
    }
  },
  {
    "id": "13",
    "slug": "business-news-01-2024",
    "category": "business",
    "author": "Author 01",
    "publishedDate": "2026-07-15T20:44:39.778Z",
    "coverImage": "https://picsum.photos/seed/business01/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Business 01",
        "excerpt": "This is an excerpt for a major news event in the business category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for business. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this business topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في business 01",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة business. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ business. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع business هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: business 01 میں اہم واقعہ",
        "excerpt": "یہ business کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ business کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس business موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans business 01",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie business. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour business. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de business."
        ]
      }
    }
  },
  {
    "id": "7",
    "slug": "world-news-07-2024",
    "category": "world",
    "author": "Author 07",
    "publishedDate": "2026-04-10T09:42:33.124Z",
    "coverImage": "https://picsum.photos/seed/world07/1200/600",
    "readingTime": 7,
    "content": {
      "en": {
        "title": "Breaking: Major Event in World 07",
        "excerpt": "This is an excerpt for a major news event in the world category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for world. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this world topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في world 07",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة world. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ world. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع world هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: world 07 میں اہم واقعہ",
        "excerpt": "یہ world کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ world کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس world موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans world 07",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie world. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour world. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de world."
        ]
      }
    }
  },
  {
    "id": "25",
    "slug": "technology-news-01-2024",
    "category": "technology",
    "author": "Author 01",
    "publishedDate": "2026-04-12T18:03:15.715Z",
    "coverImage": "https://picsum.photos/seed/technology01/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Technology 01",
        "excerpt": "This is an excerpt for a major news event in the technology category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for technology. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this technology topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في technology 01",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة technology. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ technology. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع technology هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: technology 01 میں اہم واقعہ",
        "excerpt": "یہ technology کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ technology کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس technology موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans technology 01",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie technology. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour technology. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de technology."
        ]
      }
    }
  },
  {
    "id": "20",
    "slug": "business-news-08-2024",
    "category": "business",
    "author": "Author 08",
    "publishedDate": "2026-07-19T21:31:23.388Z",
    "coverImage": "https://picsum.photos/seed/business08/1200/600",
    "readingTime": 4,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Business 08",
        "excerpt": "This is an excerpt for a major news event in the business category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for business. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this business topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في business 08",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة business. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ business. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع business هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: business 08 میں اہم واقعہ",
        "excerpt": "یہ business کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ business کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس business موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans business 08",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie business. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour business. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de business."
        ]
      }
    }
  },
  {
    "id": "15",
    "slug": "business-news-03-2024",
    "category": "business",
    "author": "Author 03",
    "publishedDate": "2026-07-03T01:36:13.584Z",
    "coverImage": "https://picsum.photos/seed/business03/1200/600",
    "readingTime": 7,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Business 03",
        "excerpt": "This is an excerpt for a major news event in the business category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for business. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this business topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في business 03",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة business. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ business. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع business هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: business 03 میں اہم واقعہ",
        "excerpt": "یہ business کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ business کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس business موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans business 03",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie business. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour business. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de business."
        ]
      }
    }
  },
  {
    "id": "17",
    "slug": "business-news-05-2024",
    "category": "business",
    "author": "Author 05",
    "publishedDate": "2026-04-08T20:21:35.535Z",
    "coverImage": "https://picsum.photos/seed/business05/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Business 05",
        "excerpt": "This is an excerpt for a major news event in the business category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for business. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this business topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في business 05",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة business. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ business. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع business هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: business 05 میں اہم واقعہ",
        "excerpt": "یہ business کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ business کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس business موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans business 05",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie business. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour business. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de business."
        ]
      }
    }
  },
  {
    "id": "37",
    "slug": "sports-news-01-2024",
    "category": "sports",
    "author": "Author 01",
    "publishedDate": "2026-03-30T10:07:38.789Z",
    "coverImage": "https://picsum.photos/seed/sports01/1200/600",
    "readingTime": 7,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Sports 01",
        "excerpt": "This is an excerpt for a major news event in the sports category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for sports. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this sports topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في sports 01",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة sports. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ sports. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع sports هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: sports 01 میں اہم واقعہ",
        "excerpt": "یہ sports کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ sports کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس sports موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans sports 01",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie sports. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour sports. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de sports."
        ]
      }
    }
  },
  {
    "id": "14",
    "slug": "business-news-02-2024",
    "category": "business",
    "author": "Author 02",
    "publishedDate": "2026-04-20T06:03:43.553Z",
    "coverImage": "https://picsum.photos/seed/business02/1200/600",
    "readingTime": 7,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Business 02",
        "excerpt": "This is an excerpt for a major news event in the business category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for business. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this business topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في business 02",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة business. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ business. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع business هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: business 02 میں اہم واقعہ",
        "excerpt": "یہ business کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ business کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس business موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans business 02",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie business. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour business. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de business."
        ]
      }
    }
  },
  {
    "id": "59",
    "slug": "entertainment-news-11-2024",
    "category": "entertainment",
    "author": "Author 11",
    "publishedDate": "2026-04-26T18:02:13.639Z",
    "coverImage": "https://picsum.photos/seed/entertainment11/1200/600",
    "readingTime": 7,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Entertainment 11",
        "excerpt": "This is an excerpt for a major news event in the entertainment category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for entertainment. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this entertainment topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في entertainment 11",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة entertainment. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ entertainment. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع entertainment هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: entertainment 11 میں اہم واقعہ",
        "excerpt": "یہ entertainment کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ entertainment کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس entertainment موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans entertainment 11",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie entertainment. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour entertainment. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de entertainment."
        ]
      }
    }
  },
  {
    "id": "43",
    "slug": "sports-news-07-2024",
    "category": "sports",
    "author": "Author 07",
    "publishedDate": "2026-05-10T20:19:44.802Z",
    "coverImage": "https://picsum.photos/seed/sports07/1200/600",
    "readingTime": 6,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Sports 07",
        "excerpt": "This is an excerpt for a major news event in the sports category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for sports. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this sports topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في sports 07",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة sports. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ sports. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع sports هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: sports 07 میں اہم واقعہ",
        "excerpt": "یہ sports کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ sports کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس sports موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans sports 07",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie sports. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour sports. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de sports."
        ]
      }
    }
  },
  {
    "id": "57",
    "slug": "entertainment-news-09-2024",
    "category": "entertainment",
    "author": "Author 09",
    "publishedDate": "2026-04-18T20:00:18.138Z",
    "coverImage": "https://picsum.photos/seed/entertainment09/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Entertainment 09",
        "excerpt": "This is an excerpt for a major news event in the entertainment category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for entertainment. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this entertainment topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في entertainment 09",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة entertainment. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ entertainment. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع entertainment هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: entertainment 09 میں اہم واقعہ",
        "excerpt": "یہ entertainment کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ entertainment کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس entertainment موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans entertainment 09",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie entertainment. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour entertainment. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de entertainment."
        ]
      }
    }
  },
  {
    "id": "10",
    "slug": "world-news-10-2024",
    "category": "world",
    "author": "Author 10",
    "publishedDate": "2026-05-28T03:58:07.485Z",
    "coverImage": "https://picsum.photos/seed/world10/1200/600",
    "readingTime": 7,
    "content": {
      "en": {
        "title": "Breaking: Major Event in World 10",
        "excerpt": "This is an excerpt for a major news event in the world category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for world. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this world topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في world 10",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة world. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ world. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع world هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: world 10 میں اہم واقعہ",
        "excerpt": "یہ world کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ world کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس world موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans world 10",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie world. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour world. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de world."
        ]
      }
    }
  },
  {
    "id": "21",
    "slug": "business-news-09-2024",
    "category": "business",
    "author": "Author 09",
    "publishedDate": "2026-04-25T15:38:48.890Z",
    "coverImage": "https://picsum.photos/seed/business09/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Business 09",
        "excerpt": "This is an excerpt for a major news event in the business category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for business. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this business topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في business 09",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة business. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ business. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع business هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: business 09 میں اہم واقعہ",
        "excerpt": "یہ business کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ business کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس business موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans business 09",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie business. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour business. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de business."
        ]
      }
    }
  },
  {
    "id": "56",
    "slug": "entertainment-news-08-2024",
    "category": "entertainment",
    "author": "Author 08",
    "publishedDate": "2026-06-03T19:06:08.226Z",
    "coverImage": "https://picsum.photos/seed/entertainment08/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Entertainment 08",
        "excerpt": "This is an excerpt for a major news event in the entertainment category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for entertainment. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this entertainment topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في entertainment 08",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة entertainment. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ entertainment. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع entertainment هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: entertainment 08 میں اہم واقعہ",
        "excerpt": "یہ entertainment کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ entertainment کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس entertainment موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans entertainment 08",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie entertainment. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour entertainment. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de entertainment."
        ]
      }
    }
  },
  {
    "id": "26",
    "slug": "technology-news-02-2024",
    "category": "technology",
    "author": "Author 02",
    "publishedDate": "2026-06-15T20:24:38.257Z",
    "coverImage": "https://picsum.photos/seed/technology02/1200/600",
    "readingTime": 6,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Technology 02",
        "excerpt": "This is an excerpt for a major news event in the technology category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for technology. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this technology topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في technology 02",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة technology. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ technology. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع technology هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: technology 02 میں اہم واقعہ",
        "excerpt": "یہ technology کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ technology کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس technology موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans technology 02",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie technology. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour technology. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de technology."
        ]
      }
    }
  },
  {
    "id": "32",
    "slug": "technology-news-08-2024",
    "category": "technology",
    "author": "Author 08",
    "publishedDate": "2026-04-16T05:34:29.353Z",
    "coverImage": "https://picsum.photos/seed/technology08/1200/600",
    "readingTime": 7,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Technology 08",
        "excerpt": "This is an excerpt for a major news event in the technology category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for technology. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this technology topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في technology 08",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة technology. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ technology. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع technology هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: technology 08 میں اہم واقعہ",
        "excerpt": "یہ technology کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ technology کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس technology موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans technology 08",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie technology. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour technology. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de technology."
        ]
      }
    }
  },
  {
    "id": "33",
    "slug": "technology-news-09-2024",
    "category": "technology",
    "author": "Author 09",
    "publishedDate": "2026-04-10T21:06:06.085Z",
    "coverImage": "https://picsum.photos/seed/technology09/1200/600",
    "readingTime": 6,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Technology 09",
        "excerpt": "This is an excerpt for a major news event in the technology category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for technology. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this technology topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في technology 09",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة technology. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ technology. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع technology هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: technology 09 میں اہم واقعہ",
        "excerpt": "یہ technology کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ technology کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس technology موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans technology 09",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie technology. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour technology. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de technology."
        ]
      }
    }
  },
  {
    "id": "2",
    "slug": "world-news-02-2024",
    "category": "world",
    "author": "Author 02",
    "publishedDate": "2026-05-01T23:02:04.720Z",
    "coverImage": "https://picsum.photos/seed/world02/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in World 02",
        "excerpt": "This is an excerpt for a major news event in the world category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for world. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this world topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في world 02",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة world. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ world. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع world هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: world 02 میں اہم واقعہ",
        "excerpt": "یہ world کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ world کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس world موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans world 02",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie world. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour world. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de world."
        ]
      }
    }
  },
  {
    "id": "4",
    "slug": "world-news-04-2024",
    "category": "world",
    "author": "Author 04",
    "publishedDate": "2026-04-03T12:24:47.204Z",
    "coverImage": "https://picsum.photos/seed/world04/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in World 04",
        "excerpt": "This is an excerpt for a major news event in the world category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for world. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this world topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في world 04",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة world. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ world. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع world هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: world 04 میں اہم واقعہ",
        "excerpt": "یہ world کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ world کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس world موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans world 04",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie world. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour world. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de world."
        ]
      }
    }
  },
  {
    "id": "5",
    "slug": "world-news-05-2024",
    "category": "world",
    "author": "Author 05",
    "publishedDate": "2026-04-18T14:25:08.884Z",
    "coverImage": "https://picsum.photos/seed/world05/1200/600",
    "readingTime": 7,
    "content": {
      "en": {
        "title": "Breaking: Major Event in World 05",
        "excerpt": "This is an excerpt for a major news event in the world category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for world. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this world topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في world 05",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة world. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ world. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع world هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: world 05 میں اہم واقعہ",
        "excerpt": "یہ world کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ world کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس world موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans world 05",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie world. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour world. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de world."
        ]
      }
    }
  },
  {
    "id": "58",
    "slug": "entertainment-news-10-2024",
    "category": "entertainment",
    "author": "Author 10",
    "publishedDate": "2026-04-26T03:51:40.295Z",
    "coverImage": "https://picsum.photos/seed/entertainment10/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Entertainment 10",
        "excerpt": "This is an excerpt for a major news event in the entertainment category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for entertainment. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this entertainment topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في entertainment 10",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة entertainment. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ entertainment. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع entertainment هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: entertainment 10 میں اہم واقعہ",
        "excerpt": "یہ entertainment کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ entertainment کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس entertainment موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans entertainment 10",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie entertainment. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour entertainment. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de entertainment."
        ]
      }
    }
  },
  {
    "id": "3",
    "slug": "world-news-03-2024",
    "category": "world",
    "author": "Author 03",
    "publishedDate": "2026-05-10T10:56:16.904Z",
    "coverImage": "https://picsum.photos/seed/world03/1200/600",
    "readingTime": 3,
    "content": {
      "en": {
        "title": "Breaking: Major Event in World 03",
        "excerpt": "This is an excerpt for a major news event in the world category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for world. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this world topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في world 03",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة world. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ world. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع world هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: world 03 میں اہم واقعہ",
        "excerpt": "یہ world کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ world کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس world موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans world 03",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie world. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour world. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de world."
        ]
      }
    }
  },
  {
    "id": "12",
    "slug": "world-news-12-2024",
    "category": "world",
    "author": "Author 12",
    "publishedDate": "2026-07-08T19:58:00.516Z",
    "coverImage": "https://picsum.photos/seed/world12/1200/600",
    "readingTime": 6,
    "content": {
      "en": {
        "title": "Breaking: Major Event in World 12",
        "excerpt": "This is an excerpt for a major news event in the world category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for world. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this world topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في world 12",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة world. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ world. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع world هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: world 12 میں اہم واقعہ",
        "excerpt": "یہ world کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ world کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس world موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans world 12",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie world. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour world. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de world."
        ]
      }
    }
  },
  {
    "id": "19",
    "slug": "business-news-07-2024",
    "category": "business",
    "author": "Author 07",
    "publishedDate": "2026-03-28T03:34:14.622Z",
    "coverImage": "https://picsum.photos/seed/business07/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Business 07",
        "excerpt": "This is an excerpt for a major news event in the business category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for business. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this business topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في business 07",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة business. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ business. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع business هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: business 07 میں اہم واقعہ",
        "excerpt": "یہ business کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ business کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس business موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans business 07",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie business. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour business. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de business."
        ]
      }
    }
  },
  {
    "id": "47",
    "slug": "sports-news-11-2024",
    "category": "sports",
    "author": "Author 11",
    "publishedDate": "2026-06-20T12:18:07.429Z",
    "coverImage": "https://picsum.photos/seed/sports11/1200/600",
    "readingTime": 4,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Sports 11",
        "excerpt": "This is an excerpt for a major news event in the sports category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for sports. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this sports topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في sports 11",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة sports. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ sports. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع sports هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: sports 11 میں اہم واقعہ",
        "excerpt": "یہ sports کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ sports کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس sports موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans sports 11",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie sports. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour sports. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de sports."
        ]
      }
    }
  },
  {
    "id": "34",
    "slug": "technology-news-10-2024",
    "category": "technology",
    "author": "Author 10",
    "publishedDate": "2026-07-04T17:42:00.516Z",
    "coverImage": "https://picsum.photos/seed/technology10/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Technology 10",
        "excerpt": "This is an excerpt for a major news event in the technology category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for technology. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this technology topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في technology 10",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة technology. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ technology. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع technology هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: technology 10 میں اہم واقعہ",
        "excerpt": "یہ technology کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ technology کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس technology موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans technology 10",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie technology. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour technology. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de technology."
        ]
      }
    }
  },
  {
    "id": "1",
    "slug": "world-news-01-2024",
    "category": "world",
    "author": "Author 01",
    "publishedDate": "2026-06-06T23:09:18.446Z",
    "coverImage": "https://picsum.photos/seed/world01/1200/600",
    "readingTime": 5,
    "content": {
      "en": {
        "title": "Breaking: Major Event in World 01",
        "excerpt": "This is an excerpt for a major news event in the world category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for world. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this world topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في world 01",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة world. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ world. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع world هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: world 01 میں اہم واقعہ",
        "excerpt": "یہ world کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ world کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس world موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans world 01",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie world. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour world. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de world."
        ]
      }
    }
  },
  {
    "id": "29",
    "slug": "technology-news-05-2024",
    "category": "technology",
    "author": "Author 05",
    "publishedDate": "2026-04-16T05:00:36.088Z",
    "coverImage": "https://picsum.photos/seed/technology05/1200/600",
    "readingTime": 7,
    "content": {
      "en": {
        "title": "Breaking: Major Event in Technology 05",
        "excerpt": "This is an excerpt for a major news event in the technology category. It provides a brief overview of the incident.",
        "body": [
          "This is the first paragraph of the news article for technology. It discusses the main points of the event in detail.",
          "The second paragraph elaborates on the context and the people involved. Experts suggest this might have long-term consequences for the industry.",
          "Finally, the last paragraph provides a conclusion and what to expect next in the coming days regarding this technology topic."
        ]
      },
      "ar": {
        "title": "عاجل: حدث رئيسي في technology 05",
        "excerpt": "هذا مقتطف لحدث إخباري رئيسي في فئة technology. يقدم لمحة موجزة عن الحادث.",
        "body": [
          "هذه هي الفقرة الأولى من المقال الإخباري لـ technology. يناقش النقاط الرئيسية للحدث بالتفصيل.",
          "توضح الفقرة الثانية السياق والأشخاص المعنيين. يشير الخبراء إلى أن هذا قد يكون له عواقب طويلة المدى على الصناعة.",
          "أخيرًا، تقدم الفقرة الأخيرة استنتاجًا وما يمكن توقعه بعد ذلك في الأيام القادمة بخصوص موضوع technology هذا."
        ]
      },
      "ur": {
        "title": "بریکنگ: technology 05 میں اہم واقعہ",
        "excerpt": "یہ technology کے زمرے میں ایک اہم خبر کے واقعے کا خلاصہ ہے۔ یہ واقعے کا ایک مختصر جائزہ فراہم کرتا ہے۔",
        "body": [
          "یہ technology کے لیے خبر کے مضمون کا پہلا پیراگراف ہے۔ یہ واقعے کے اہم نکات پر تفصیل سے بحث کرتا ہے۔",
          "دوسرا پیراگراف سیاق و سباق اور شامل لوگوں کی وضاحت کرتا ہے۔ ماہرین کا مشورہ ہے کہ اس کے صنعت کے لیے طویل مدتی نتائج ہو سکتے ہیں۔",
          "آخر میں، آخری پیراگراف ایک نتیجہ اور یہ فراہم کرتا ہے کہ آنے والے دنوں میں اس technology موضوع کے حوالے سے کیا توقع کی جائے۔"
        ]
      },
      "fr": {
        "title": "Flash : Événement majeur dans technology 05",
        "excerpt": "Ceci est un extrait d'un événement d'actualité majeur dans la catégorie technology. Il fournit un bref aperçu de l'incident.",
        "body": [
          "Ceci est le premier paragraphe de l'article de presse pour technology. Il discute en détail des principaux points de l'événement.",
          "Le deuxième paragraphe élabore sur le contexte et les personnes impliquées. Les experts suggèrent que cela pourrait avoir des conséquences à long terme pour l'industrie.",
          "Enfin, le dernier paragraphe fournit une conclusion et ce à quoi s'attendre dans les prochains jours concernant ce sujet de technology."
        ]
      }
    }
  }
];
