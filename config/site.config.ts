/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'WW1 Battle Tours',

  description: 'WWI battlefield travel guides, museum reviews and history explainers from WW1 Battle Tours.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://ww1battletours.co.uk',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Battlefield Guides',
      slug: 'battlefield-guides',
      description: 'Battlefield Guides articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Tour & Museum Reviews',
      slug: 'tour-reviews',
      description: 'Tour & Museum Reviews articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'History Guides',
      slug: 'history-guides',
      description: 'History Guides articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Memorial Guides',
      slug: 'memorial-guides',
      description: 'Memorial Guides articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'WW1 Books & Media',
      slug: 'ww1-books',
      description: 'WW1 Books & Media articles and buying advice',
    },
  ],
};


/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
