import { pageMetadata } from '../../lib/site';
import { ProjectsPage } from '../../views/ProjectsPage';

export const metadata = pageMetadata(
  'Work',
  'Selected projects built end to end: event ticketing, crypto-to-naira payments, restaurants, sports fan engagement, weddings and hotel booking.',
  '/projects',
);

export default function Page() {
  return <ProjectsPage />;
}
