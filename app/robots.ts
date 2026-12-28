import type { MetadataRoute } from 'next'

export const dynamic = 'force-static';

const baseUrl = process.env.BASE_URL || "http://localhost:3000";
 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}