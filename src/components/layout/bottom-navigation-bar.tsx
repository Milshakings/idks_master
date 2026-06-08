
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search as SearchIcon, Heart, UserCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAccessibility } from '@/contexts/AccessibilityContext'; // Added
import { useEffect, useState } from 'react'; // Added for mounted state

const navItemsData = {
  es: [
    { href: '/home', label: 'Home', icon: Home },
    { href: '/search', label: 'Search', icon: SearchIcon }, // Kept "Search" as it's common
    { href: '/favorites', label: 'Favoritos', icon: Heart },
    { href: '/profile', label: 'Perfil', icon: UserCircle2 },
  ],
  en: [
    { href: '/home', label: 'Home', icon: Home },
    { href: '/search', label: 'Search', icon: SearchIcon },
    { href: '/favorites', label: 'Favorites', icon: Heart },
    { href: '/profile', label: 'Profile', icon: UserCircle2 },
  ],
};

export function BottomNavigationBar() {
  const pathname = usePathname();
  const { language } = useAccessibility(); // Added
  const [mounted, setMounted] = useState(false); // Added
  useEffect(() => setMounted(true), []); // Added

  const navItems = mounted ? navItemsData[language] : navItemsData['es']; // Updated

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/40 bg-background/95 shadow-t-lg backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto grid h-16 max-w-md grid-cols-4 items-center">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href === '/home' && pathname === '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center rounded-lg p-2 text-sm transition-colors hover:bg-accent/10',
                isActive ? 'text-primary font-semibold' : 'text-muted-foreground'
              )}
              aria-current={isActive ? 'page' : undefined}
            >
              <item.icon className={cn('h-6 w-6', isActive ? 'text-primary' : '')} />
              <span className="mt-1 text-xs">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
