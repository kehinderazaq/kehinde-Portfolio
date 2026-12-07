import type { Metadata } from 'next';
import { ExperiencePage } from '../../views/ExperiencePage';

export const metadata: Metadata = {
  title: 'Journey',
  description: 'Roles and measurable impact across Konvato, Fanful, Weddn and AltSchool Africa.',
  alternates: { canonical: '/experience' },
};

export default function Page() {
  return <ExperiencePage />;
}
