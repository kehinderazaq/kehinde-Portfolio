import { pageMetadata } from '../../lib/site';
import { ContactPage } from '../../views/ContactPage';

export const metadata = pageMetadata(
  'Contact',
  'Hire Kehinde Razaq for a developer role, or start a freelance project. Backend, full-stack, front-end and automation, UK-based, remote or hybrid.',
  '/contact',
);

export default function Page() {
  return <ContactPage />;
}
