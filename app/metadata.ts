import { Metadata } from 'next';

const metadata: Metadata = {
  metadataBase: new URL('https://bar-els-fogons.vercel.app'),
  title: 'Bar Els Fogons | Comida Dominicana en Girona',
  description: 'Restaurante dominicano en Girona. Disfruta de auténtica comida caribeña en Bar Els Fogons con un ambiente familiar y acogedor.',
  keywords: ['bar', 'dominicano', 'comida', 'Girona', 'Fogons'],
  openGraph: {
    title: 'Bar Els Fogons | Comida Dominicana en Girona',
    description: 'Auténtico sabor dominicano en el corazón de Girona.',
    url: 'https://bar-els-fogons.vercel.app',
    siteName: 'Bar Els Fogons',
    images: [
      {
        url: '/gallery/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Bar Els Fogons en Girona',
      },
    ],
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bar Els Fogons | Comida Dominicana en Girona',
    description: 'Restaurante dominicano en Girona. Comida caribeña auténtica y ambiente acogedor.',
    images: ['/gallery/og-image.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default metadata;