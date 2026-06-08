
'use client'; // Added 'use client' as we are using hooks
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { AppLogo } from '@/components/icons/app-logo';
import { useAccessibility } from '@/contexts/AccessibilityContext'; // Added
import { useEffect, useState } from 'react'; // Added

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { language } = useAccessibility(); // Added
  const [mounted, setMounted] = useState(false); // Added
  useEffect(() => setMounted(true), []); // Added

  if (!mounted) { // Added
     // Render a minimal layout or null during server render/before hydration
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <header className="p-4">
          <div className="container mx-auto flex justify-between items-center">
            {/* Placeholder or minimal content */}
          </div>
        </header>
        <main className="flex-grow flex flex-col items-center justify-center p-6">
          {/* Optionally, a loading spinner or nothing */}
        </main>
        <footer className="p-4 text-center text-sm text-muted-foreground">
           &copy; {new Date().getFullYear()} Kids by Idiomania {/* Keep footer simple */}
        </footer>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="p-4">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center text-sm text-primary hover:underline">
            <ArrowLeft className="h-5 w-5 mr-1" />
            {language === 'es' ? 'Volver al inicio' : 'Back to home'}
          </Link>
          <AppLogo />
        </div>
      </header>
      <main className="flex-grow flex flex-col items-center justify-center p-6">
        {children}
      </main>
      <footer className="p-4 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Kids by Idiomania
      </footer>
    </div>
  );
}
