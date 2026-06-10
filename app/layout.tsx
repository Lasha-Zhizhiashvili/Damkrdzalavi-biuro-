import type { Metadata } from 'next'
import { Noto_Sans_Georgian } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const notoSansGeorgian = Noto_Sans_Georgian({
  subsets: ['georgian'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-body',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ialqani.ge'),
  title: {
    default: 'დამკრძალავი ბიურო იალქანი | გამოსვენების სერვისი',
    template: '%s | დამკრძალავი ბიურო იალქანი',
  },
  description:
    'დამკრძალავი ბიურო იალქანი — საბანკეტო დარბაზები, ქვაზე ხატვა, კუბოების გაყიდვა. 24/7 ხელმისაწვდომი. დაგვიკავშირდით: 599 40 13 73.',
  keywords: [
    'დამკრძალავი ბიურო',
    'გამოსვენება',
    'საბანკეტო დარბაზი',
    'ქვაზე ხატვა',
    'კუბოები',
    'ialqani',
    'იალქანი',
  ],
  authors: [{ name: 'დამკრძალავი ბიურო იალქანი' }],
  creator: 'დამკრძალავი ბიურო იალქანი',
  openGraph: {
    type: 'website',
    locale: 'ka_GE',
    url: 'https://ialqani.ge',
    siteName: 'დამკრძალავი ბიურო იალქანი',
    title: 'დამკრძალავი ბიურო იალქანი',
    description:
      'საბანკეტო დარბაზები, ქვაზე ხატვა, კუბოების გაყიდვა. 24/7 სერვისი.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'დამკრძალავი ბიურო იალქანი',
    description: 'საბანკეტო დარბაზები, ქვაზე ხატვა, კუბოების გაყიდვა. 24/7.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: 'https://ialqani.ge',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FuneralHome',
  name: 'დამკრძალავი ბიურო იალქანი',
  url: 'https://ialqani.ge',
  telephone: ['+995599401373', '+995558623281'],
  openingHours: 'Mo-Su 00:00-23:59',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'GE',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'მომსახურება',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'საბანკეტო დარბაზები' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'ქვაზე ხატვა' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'კუბოების გაყიდვა' } },
    ],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ka">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={notoSansGeorgian.variable}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
