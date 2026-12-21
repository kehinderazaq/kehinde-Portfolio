import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { shareImage, siteDescription, siteName, siteTitle, siteUrl } from '../lib/site';
import { portfolioConfig } from '../store/portfolioData';
import Shell from './Shell';
import '../styles.css';

// Weights are listed on purpose: regular Inter Tight text shows as 500, which is the intended look.
// Downloaded once at build time and served from this site, so a slow Google never holds up a page.
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter' });
const interTight = Inter_Tight({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-inter-tight' });
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: `%s — ${siteName}` },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  keywords: ['full-stack developer', 'React', 'TypeScript', 'C#', '.NET', 'PostgreSQL', 'n8n', 'AI automation', 'UK', 'hire full-stack developer', 'freelance developer', 'portfolio'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName,
    title: siteTitle,
    description: siteDescription,
    url: '/',
    locale: 'en_GB',
    images: [shareImage],
  },
  twitter: { card: 'summary_large_image', title: siteTitle, description: siteDescription, images: [shareImage.url] },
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
  knowsAbout: ['React', 'TypeScript', 'C#', '.NET', 'PostgreSQL', 'Supabase', 'n8n', 'AI automation'],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  // Shown in development so it can be previewed; in production it needs a real webhook.
  const chatEnabled = process.env.NODE_ENV === 'development' || Boolean(process.env.N8N_CHAT_WEBHOOK_URL);
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${jetBrainsMono.variable}`} data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>
        <Shell chatEnabled={chatEnabled}>{children}</Shell>
      </body>
    </html>
  );
}
