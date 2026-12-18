import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { siteDescription, siteName, siteTitle, siteUrl } from '../lib/site';
import { portfolioConfig } from '../store/portfolioData';
import Shell from './Shell';
import '../styles.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: `%s — ${siteName}` },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  keywords: ['full-stack developer', 'React', 'TypeScript', 'C#', '.NET', 'PostgreSQL', 'UK', 'portfolio'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName,
    title: siteTitle,
    description: siteDescription,
    url: '/',
    locale: 'en_GB',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: `${siteName} — Full-stack developer` }],
  },
  twitter: { card: 'summary_large_image', title: siteTitle, description: siteDescription, images: ['/og.jpg'] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0b' },
    { media: '(prefers-color-scheme: light)', color: '#f3f3f0' },
  ],
  colorScheme: 'dark light',
};

const themeScript = `try{if(localStorage.getItem('portfolio-theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}`;

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteName,
  jobTitle: portfolioConfig.role,
  url: siteUrl,
  email: `mailto:${portfolioConfig.email}`,
  sameAs: [portfolioConfig.socials.github, portfolioConfig.socials.linkedin],
  address: { '@type': 'PostalAddress', addressCountry: 'GB' },
  knowsAbout: ['React', 'TypeScript', 'C#', '.NET', 'PostgreSQL'],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
