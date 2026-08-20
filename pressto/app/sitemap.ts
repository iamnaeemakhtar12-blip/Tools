import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://pressto.dev';
  
  const tools = [
    '',
    '/tools/jpg-to-pdf',
    '/tools/compress-image',
    '/tools/jpg-to-png',
    '/tools/png-to-jpg',
    '/tools/resize-image',
    '/tools/to-webp',
    '/tools/crop-image',
    '/tools/photo-editor',
    '/tools/pdf-to-jpg',
    '/about',
    '/privacy',
    '/terms'
  ];

  return tools.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}
