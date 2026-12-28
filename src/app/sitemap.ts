import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const domain = process.env.COZE_PROJECT_DOMAIN_DEFAULT || '';
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL
    || (domain ? (domain.startsWith('http') ? domain : `https://${domain}`) : 'http://localhost:5000');

  // 静态页面
  const staticPages = [
    { url: baseUrl, lastModified: new Date('2026-09-01'), changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${baseUrl}/bridges`, lastModified: new Date('2026-09-01'), changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${baseUrl}/lab`, lastModified: new Date('2026-12-28'), changeFrequency: 'weekly' as const, priority: 0.95 },
    { url: `${baseUrl}/tutor`, lastModified: new Date('2026-12-28'), changeFrequency: 'weekly' as const, priority: 0.95 },
    { url: `${baseUrl}/progress`, lastModified: new Date('2026-12-28'), changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${baseUrl}/dougong`, lastModified: new Date('2026-09-01'), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/dougong/assembly`, lastModified: new Date('2026-09-01'), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/dougong/arch-build`, lastModified: new Date('2026-09-01'), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/dougong/guess`, lastModified: new Date('2026-09-01'), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/passport`, lastModified: new Date('2026-09-01'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: `${baseUrl}/interact`, lastModified: new Date('2026-12-28'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: `${baseUrl}/about`, lastModified: new Date('2026-09-01'), changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${baseUrl}/feedback`, lastModified: new Date('2026-12-28'), changeFrequency: 'monthly' as const, priority: 0.4 },
  ];

  return staticPages;
}
