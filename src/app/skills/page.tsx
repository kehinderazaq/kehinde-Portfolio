import type { Metadata } from 'next';
import { SkillsPage } from '../../views/SkillsPage';

export const metadata: Metadata = {
  title: 'Toolkit',
  description: 'The tools and process behind the work: React, TypeScript, C#, .NET Core, PostgreSQL and more.',
  alternates: { canonical: '/skills' },
};

export default function Page() {
  return <SkillsPage />;
}
