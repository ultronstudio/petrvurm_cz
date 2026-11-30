import type { MetadataRoute } from 'next';
import { getPublishedBlogPosts } from '@/lib/blog';
import { getProjects } from '@/lib/projects';
import { getAllCities, SITE_URL, STATIC_ROUTES } from '@/site.config';

function getSitemapMeta(route: string): Pick<MetadataRoute.Sitemap[number], 'changeFrequency' | 'priority'> {
  if (route === '/') return { changeFrequency: 'weekly', priority: 1 };
  if (route === '/projekty') return { changeFrequency: 'monthly', priority: 0.9 };
  if (route.startsWith('/projekty/')) return { changeFrequency: 'monthly', priority: 0.8 };
  if (route === '/blog') return { changeFrequency: 'weekly', priority: 0.9 };
  if (route.startsWith('/blog/')) return { changeFrequency: 'monthly', priority: 0.8 };
  if (['/programovani', '/it-servis', '/kyberbezpecnost', '/vyuka', '/cenik', '/kontakt'].includes(route)) return { changeFrequency: 'monthly', priority: 0.8 };
  if (route === '/o-mne') return { changeFrequency: 'monthly', priority: 0.7 };
  if (route === '/osobni') return { changeFrequency: 'monthly', priority: 0.5 };
  if (route === '/gdpr' || route === '/obchodni-podminky') return { changeFrequency: 'yearly', priority: 0.3 };
  if (route.startsWith('/it-servis/')) return { changeFrequency: 'monthly', priority: 0.5 };
  return { changeFrequency: 'monthly', priority: 0.7 };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const projectSlugs = getProjects().filter((project) => project.index).map((project) => project.slug);
  const blogPosts = getPublishedBlogPosts().filter((post) => post.index);
  const routes = [
    ...STATIC_ROUTES,
    ...projectSlugs.map((slug) => `/projekty/${slug}`),
    ...getAllCities().map((city) => `/it-servis/${city.slug}`),
  ];

  const standardRoutes = [...new Set(routes)].map((route) => ({
    url: `${SITE_URL}${route}`,
    ...getSitemapMeta(route),
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.updatedAt ?? post.publishedAt,
    ...getSitemapMeta(`/blog/${post.slug}`),
  }));

  return [...standardRoutes, ...blogRoutes];
}
