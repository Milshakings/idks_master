
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { PageTitle } from '@/components/shared/page-title';
import { ArrowLeft } from 'lucide-react';

const methodologies = [
  { name: 'Montessori', slug: 'montessori' },
  { name: 'Waldorf', slug: 'waldorf' },
  { name: 'Gamificación', slug: 'gamificacion' },
  { name: 'Montessori & Waldorf', slug: 'montessori-waldorf' },
  { name: 'Waldorf & Gamificación', slug: 'waldorf-gamificacion' },
];

export default function MethodologiesPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <Button variant="link" className="pl-0 text-primary hover:underline" onClick={() => router.back()}>
        <ArrowLeft className="h-5 w-5 mr-1" />
        Volver
      </Button>

      <div>
        <p className="text-lg text-muted-foreground">Explora</p>
        <PageTitle className="mb-0 -mt-1">Metodologías</PageTitle>
      </div>

      <div className="space-y-3">
        {methodologies.map((methodology) => (
          <Button
            key={methodology.slug}
            variant="secondary"
            className="w-full justify-center h-auto py-4 px-4 rounded-xl text-left shadow-sm hover:shadow-md transition-shadow text-lg"
            asChild
          >
            <Link href={`/methodologies/${methodology.slug}`}>
              {methodology.name}
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
}
