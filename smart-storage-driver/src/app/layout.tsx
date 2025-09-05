import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { DriverProvider } from '@/contexts/DriverContext';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Smart Storage UAE - Driver',
  description: 'Driver portal for Smart Storage UAE delivery management',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <DriverProvider>
          {children}
        </DriverProvider>
      </body>
    </html>
  );
}
