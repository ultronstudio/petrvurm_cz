import type { Metadata } from 'next';
import './globals.css';
import { Theme } from '@radix-ui/themes';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import JsonLd from '@/components/Ui/JsonLd';
import { SITE_URL } from '@/site.config';
import { IDENTITY, SITE_DESCRIPTION, SITE_TITLE } from '@/lib/identity';
import { DEFAULT_OG_IMAGE, businessJsonLd, personJsonLd, websiteJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: IDENTITY.name,
  title: {
    default: SITE_TITLE,
    template: `%s | ${IDENTITY.name}`,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: IDENTITY.name, url: '/o-mne' }],
  creator: IDENTITY.name,
  publisher: IDENTITY.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'cs_CZ',
    url: SITE_URL,
    siteName: IDENTITY.name,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const globalJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [personJsonLd, businessJsonLd, websiteJsonLd],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="cs">
      <head>
        <link rel="describedby" href="/llms.txt" />
      </head>
      <body className="bg-[#111113] p-[0.01px]">
        <JsonLd data={globalJsonLd} />
        <Theme appearance="dark" accentColor="indigo" grayColor="slate" hasBackground panelBackground="solid" radius="small" scaling="100%">
          <Navbar />
          <main className="flow-root bg-background pt-16 text-foreground">{children}</main>
          <Footer />
        </Theme>
      </body>
    </html>
  );
}
