import { pageMetadata } from '../../lib/site';
import { NotesPage } from '../../views/NotesPage';

export const metadata = pageMetadata(
  'Notes',
  'Short write-ups from the work: product flows, reusable components and lessons from shipping.',
  '/notes',
);

export default function Page() {
  return <NotesPage />;
}
