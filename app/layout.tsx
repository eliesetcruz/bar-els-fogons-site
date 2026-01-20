import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://bar-els-fogons.vercel.app'),
  title: 'Bar Els Fogons | Comida Dominicana en Girona',
  description: 'Bar Els Fogons – Restaurante dominicano en Girona con auténtica comida caribeña. Ven y disfruta de nuestros platos caseros y ambiente familiar.',
  keywords: 'bar, dominicano, comida, Girona, Fogons',
  openGraph: {
    title: 'Bar Els Fogons | Comida Dominicana en Girona',
    description: 'Descubre Bar Els Fogons, auténtico restaurante dominicano en Girona.',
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
    description: 'Auténtico sabor dominicano en el corazón de Girona.',
    images: ['/gallery/og-image.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <meta name="keywords" content="bar, dominicano, comida, Girona, Fogons" />
      </head>
      <body className="min-h-screen bg-black text-white">
        {children}
      </body>
    </html>
  );
}