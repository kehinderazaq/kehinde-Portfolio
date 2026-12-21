import { pageMetadata } from '../../lib/site';
import { ExperiencePage } from '../../views/ExperiencePage';

export const metadata = pageMetadata(
  'Journey',
  'Roles and measurable impact across Konvato, freelance work, Fanful, Weddn and AltSchool Africa.',
  '/experience',
);

export default function Page() {
  return <ExperiencePage />;
}
