import type { Metadata } from 'next';
import { AboutPage } from '../../views/AboutPage';

export const metadata: Metadata = {
  title: 'About',
  description: 'Background, principles and education of Kehinde Razaq, a full-stack developer working across React, TypeScript, C# and .NET.',
  alternates: { canonical: '/about' },
};

export default function Page() {
  return <AboutPage />;
}
