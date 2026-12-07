import type { Metadata } from 'next';
import { NotesPage } from '../../views/NotesPage';

export const metadata: Metadata = {
  title: 'Notes',
  description: 'Short write-ups from the work: product flows, reusable components and lessons from shipping.',
  alternates: { canonical: '/notes' },
};

export default function Page() {
  return <NotesPage />;
}
