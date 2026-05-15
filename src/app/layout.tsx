import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Grand Azure | 5-Star Luxury Hotel',
  description: 'Experience unparalleled luxury at The Grand Azure. World-class amenities, Michelin-star dining, and breathtaking ocean views in the heart of paradise.',
  keywords: 'luxury hotel, 5 star hotel, resort, spa, fine dining, ocean view',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}