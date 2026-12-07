import type { Metadata } from 'next';
import { ContactPage } from '../../views/ContactPage';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch about full-stack roles in the UK, remote or hybrid.',
  alternates: { canonical: '/contact' },
};

export default function Page() {
  return <ContactPage />;
}
