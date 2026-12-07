import type { Metadata } from 'next';
import { ProjectsPage } from '../../views/ProjectsPage';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected projects built end to end: event ticketing, sports fan engagement, weddings and hotel booking.',
  alternates: { canonical: '/projects' },
};

export default function Page() {
  return <ProjectsPage />;
}
