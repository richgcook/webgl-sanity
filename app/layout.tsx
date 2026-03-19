import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { client } from '@/sanity/lib/client';
import { siteSettingsQuery } from '@/sanity/lib/queries';
import { SiteSettings } from '@/types';
import Navigation from '@/components/Navigation';

const inter = Inter({ subsets: ['latin'] });

export async function generateMetadata(): Promise<Metadata> {
  const settings: SiteSettings | null = await client.fetch(siteSettingsQuery).catch(() => null);
  return {
    title: settings?.title ?? 'Portfolio',
    description: settings?.description ?? 'A creative developer portfolio.',
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings: SiteSettings | null = await client.fetch(siteSettingsQuery).catch(() => null);

  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Navigation siteTitle={settings?.title ?? 'Portfolio'} />
        {children}
      </body>
    </html>
  );
}
