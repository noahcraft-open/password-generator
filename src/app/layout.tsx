import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Free Password Generator - Strong & Secure | PassGenPro',
  description:
    'Generate strong, secure random passwords instantly. Customize length, characters, and strength. Free online password generator tool by Noah AI Labs. No data stored.',
  keywords: [
    'password generator',
    'random password',
    'strong password generator',
    'secure password',
    'online password generator',
    'free password generator',
  ],
  authors: [{ name: 'Noah AI Labs' }],
  openGraph: {
    title: 'Free Password Generator - Strong & Secure | PassGenPro',
    description:
      'Generate strong, secure random passwords instantly with customizable options. Free tool by Noah AI Labs.',
    type: 'website',
    siteName: 'PassGenPro',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Password Generator - Strong & Secure | PassGenPro',
    description:
      'Generate strong, secure random passwords instantly with customizable options. Free tool by Noah AI Labs.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'PassGenPro',
    description:
      'Free online password generator tool. Create strong, secure random passwords with customizable length and character options.',
    url: 'https://passgen.noahailabs.com',
    applicationCategory: 'SecurityApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Organization',
      name: 'Noah AI Labs',
    },
  };

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
