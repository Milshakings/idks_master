import Link from 'next/link';
import { AppLogo } from '@/components/icons/app-logo';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/" aria-label="Go to homepage">
          <AppLogo />
        </Link>
        {/* Add any header actions here if needed, e.g. settings, notifications */}
      </div>
    </header>
  );
}
