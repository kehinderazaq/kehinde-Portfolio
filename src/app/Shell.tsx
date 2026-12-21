'use client';

import type { ReactNode } from 'react';
import { ChatWidget } from '../components/ChatWidget';
import { Layout } from '../components/Layout';

export default function Shell({ children, chatEnabled }: { children: ReactNode; chatEnabled: boolean }) {
  return (
    <>
      <Layout>{children}</Layout>
      {chatEnabled && <ChatWidget />}
    </>
  );
}
