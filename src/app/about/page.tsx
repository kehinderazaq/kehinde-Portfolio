import { pageMetadata } from '../../lib/site';
import { AboutPage } from '../../views/AboutPage';

export const metadata = pageMetadata(
  'About',
  'Background, principles and education of Kehinde Razaq, a full-stack developer working across C#, .NET, PostgreSQL and React.',
  '/about',
);

export default function Page() {
  return <AboutPage />;
}
