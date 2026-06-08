
'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { PageTitle } from '@/components/shared/page-title';
import { ArrowLeft } from 'lucide-react';

const levels = [
  { name: '1ro Básico', slug: 'primero-basico' },
  { name: '2do Básico', slug: 'segundo-basico' },
  { name: '3ro Básico', slug: 'tercero-basico' },
  { name: '4to Básico', slug: 'cuarto-basico' },
  { name: '5to Básico', slug: 'quinto-basico' },
  { name: '6to Básico', slug: 'sexto-basico' },
];

export default function SpecificMethodologyPage() {
  const params = useParams();
  const router = useRouter();
  const methodologyName = params.name ? decodeURIComponent(params.name as string) : 'Methodology';

  // Capitalize first letter of methodology name
  const displayMethodologyName = methodologyName.charAt(0).toUpperCase() + methodologyName.slice(1);

  return (
    <div className="space-y-6">
      <Button variant="link" className="pl-0 text-primary hover:underline" onClick={() => router.back()}>
        <ArrowLeft className="h-5 w-5 mr-1" />
        Volver
      </Button>

      <div>
        <p className="text-sm text-muted-foreground">Metodologías</p>
        <PageTitle className="mb-0">{displayMethodologyName}</PageTitle>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        {levels.map((level) => (
          <Button
            key={level.slug}
            variant="secondary"
            className="h-auto aspect-square rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center flex flex-col justify-center items-center p-4"
            asChild
          >
            <Link href={`/levels/${level.slug}?methodology=${methodologyName.toLowerCase()}`}>
              <span className="text-lg font-semibold block text-secondary-foreground">{level.name.split(' ')[0]}</span>
              <span className="text-md block text-secondary-foreground">{level.name.split(' ')[1]}</span>
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
}
