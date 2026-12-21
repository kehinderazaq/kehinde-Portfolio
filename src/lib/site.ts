import type { Metadata } from 'next';

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.kehinderazaq.com').replace(/\/$/, '');
export const siteName = 'Kehinde Razaq';
export const siteTitle = 'Kehinde Razaq — Full-Stack Software Developer';
export const siteDescription =
  'Full-stack developer building products end to end: C# and .NET APIs, PostgreSQL databases, React interfaces and n8n automations. Open to job offers and freelance projects.';
export const shareImage = { url: '/og.jpg', width: 1200, height: 630, alt: `${siteName} — Full-stack developer` };

/** Next.js replaces openGraph and twitter whole per page, so each page must repeat the share image. */
export const pageMetadata = (title: string, description: string, path: string): Metadata => {
  const shareTitle = `${title} — ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName, locale: 'en_GB', title: shareTitle, description, url: path, images: [shareImage] },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: [shareImage.url] },
  };
};
