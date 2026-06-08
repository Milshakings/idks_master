
import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster";
import { AccessibilityProvider } from '@/contexts/AccessibilityContext';
import { ApplyAccessibility } from '@/components/layout/apply-accessibility';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kids by Idiomania',
  description: 'Fun and engaging learning for kids!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AccessibilityProvider>
      <html lang="en" suppressHydrationWarning>
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        </head>
        <body className="font-body antialiased">
          <ApplyAccessibility />
          {children}
          <Toaster />
        </body>
      </html>
    </AccessibilityProvider>
  );
}
