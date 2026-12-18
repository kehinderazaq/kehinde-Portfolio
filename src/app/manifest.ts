import type { MetadataRoute } from 'next';
import { siteDescription, siteName } from '../lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteName} — Portfolio`,
    short_name: siteName,
    description: siteDescription,
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0b0b',
    theme_color: '#0b0b0b',
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
