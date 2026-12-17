import { MetadataRoute } from 'next';

const baseUrl = 'https://sarthi.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/login',
    '/elder',
    '/elder/medicines',
    '/elder/why-skipped',
    '/elder/help',
    '/caregiver',
  ];

  return routes.map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}
