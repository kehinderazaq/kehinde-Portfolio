import type { Metadata } from 'next';
import { NotFoundPage } from '../views/NotFoundPage';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return <NotFoundPage />;
}
