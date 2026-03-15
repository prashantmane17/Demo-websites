import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tres Caminos Mexican Restaurant | Authentic Mexican Food in Caseyville, IL',
  description:
    'Tres Caminos serves the best authentic Mexican food in the Caseyville & Collinsville, Illinois area. Enjoy burritos, tacos, fajitas, fresh margaritas & more. Dine-in or order online.',
  keywords: [
    'Mexican restaurant',
    'Caseyville IL',
    'Collinsville IL',
    'authentic Mexican food',
    'tacos',
    'burritos',
    'margaritas',
    'Tres Caminos',
  ],
  openGraph: {
    title: 'Tres Caminos Mexican Restaurant | Caseyville, IL',
    description:
      'Serving the best Mexican food in the Collinsville and Caseyville, Illinois area. Fresh ingredients, authentic recipes, vibrant atmosphere.',
    url: 'https://tres-caminos.com',
    siteName: 'Tres Caminos Mexican Restaurant',
    images: [
      {
        url: 'https://tres-caminos.com/picts/tres-caminos-logo.jpg',
        width: 800,
        height: 600,
        alt: 'Tres Caminos Mexican Restaurant',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tres Caminos Mexican Restaurant | Caseyville, IL',
    description:
      'Serving the best Mexican food in the Collinsville and Caseyville, Illinois area.',
    images: ['https://tres-caminos.com/picts/tres-caminos-logo.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Tres Caminos Mexican Restaurant',
  image: 'https://tres-caminos.com/picts/tres-caminos-logo.jpg',
  url: 'https://tres-caminos.com',
  telephone: '+1-618-922-0634',
  servesCuisine: 'Mexican',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '601 N Main St',
    addressLocality: 'Caseyville',
    addressRegion: 'IL',
    postalCode: '62232',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 38.6345,
    longitude: -90.0265,
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.6',
    reviewCount: '2060',
    bestRating: '5',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Sunday'],
      opens: '11:00',
      closes: '21:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Friday', 'Saturday'],
      opens: '11:00',
      closes: '22:00',
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
