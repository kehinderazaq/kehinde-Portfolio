import { pageMetadata } from '../../lib/site';
import { SkillsPage } from '../../views/SkillsPage';

export const metadata = pageMetadata(
  'Toolkit',
  'What I bring to your team or project, and the tools I use: C# and .NET APIs, PostgreSQL, React, n8n automation, AI agents and full testing.',
  '/skills',
);

export default function Page() {
  return <SkillsPage />;
}
