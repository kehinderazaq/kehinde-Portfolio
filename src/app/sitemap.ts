import type { MetadataRoute } from 'next';
import { siteUrl } from '../lib/site';
import { curatedProjects, portfolioConfig } from '../store/portfolioData';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/projects', '/notes', '/about', '/experience', '/skills', '/contact'];
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: 'monthly' as const, priority: path === '' ? 1 : 0.7 })),
    ...curatedProjects.map((project) => ({ url: `${siteUrl}/project/${project.id}`, priority: 0.8 })),
    ...portfolioConfig.experience.map((job) => ({ url: `${siteUrl}/experience/${job.id}`, priority: 0.5 })),
  ];
}
