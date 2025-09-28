export const metadata = {
  title: 'CB v2 App',
  description: 'Implements components exactly as in cb v2.md',
};

import './globals.css';
import React from 'react';
import { Footer } from '@/components/ui/footer-section';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="format-detection" content="telephone=no, date=no, email=no, address=no" />
      </head>
      <body>
        <div className="min-h-screen flex flex-col">
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

