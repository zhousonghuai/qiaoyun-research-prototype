import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const domain = process.env.COZE_PROJECT_DOMAIN_DEFAULT || '';
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL
    || (domain ? (domain.startsWith('http') ? domain : `https://${domain}`) : 'http://localhost:5000');

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
