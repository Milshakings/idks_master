import type { ReactNode } from 'react';

interface PageTitleProps {
  children: ReactNode;
  className?: string;
}

export function PageTitle({ children, className }: PageTitleProps) {
  return (
    <h1 className={`mb-6 text-3xl font-headline font-bold tracking-tight text-primary ${className}`}>
      {children}
    </h1>
  );
}
