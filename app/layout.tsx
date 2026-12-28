import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'TensorPass Help (Community) — AI Connect demo',
  description:
    'Unofficial community help center for TensorPass, AI Wallet, and AI Connect, with setup diagnostics and an AI chat grounded in public docs.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="site-banner" role="note">
          <strong>Unofficial community project</strong>
          {' '}
          — community demo by
          {' '}
          <a href="https://github.com/degenanddev">@degenanddev</a>
          , built with the
          {' '}
          <a href="https://github.com/tensorpass/aiconnect">AI Connect SDK</a>
          . Not affiliated with TensorPass. Official help:
          {' '}
          <a href="https://tensorpass.app/help">tensorpass.app/help</a>
        </div>
        {children}
      </body>
    </html>
  );
}