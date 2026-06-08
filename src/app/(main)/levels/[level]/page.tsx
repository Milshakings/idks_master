
'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { PageTitle } from '@/components/shared/page-title';
import { ArrowLeft, PlayCircle } from 'lucide-react';

interface ActivityItem {
  id: string;
  title: string;
}

const mockActivities: { [key: string]: ActivityItem[] } = {
  'primero-basico': [
    { id: 'greetings101', title: 'Greetings and Introductions' },
    { id: 'colorshapes202', title: 'Colors and Shapes' },
    { id: 'numbers303', title: 'Numbers and Counting' },
    { id: 'alphabet404', title: 'The Alphabet and Phonics' },
    { id: 'bodyparts505', title: 'Parts of the Body and Senses' },
    { id: 'carrera-alimentos-saludables', title: 'CARRERA DE ALIMENTOS SALUDABLES' },
    { id: 'gira-la-ruleta-saludable', title: 'GIRA LA RULETA SALUDABLE' },
  ],
  'segundo-basico': [
    { id: 'chef-saludable', title: 'CHEF SALUDABLE' },
    { id: 'colorful-healthy-adventure', title: 'Colorful Healthy Adventure' },
  ],
  'tercero-basico': [
    // Add activities for "Tercero Básico" if needed
  ],
  // Add more levels and their activities as needed
};

function formatLevelName(slug: string): string {
  if (!slug) return "Level";
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default function SpecificLevelPage() {
  const router = useRouter();
  const params = useParams();
  const levelSlug = typeof params.level === 'string' ? params.level : '';
  const levelName = formatLevelName(levelSlug);
  const activities = mockActivities[levelSlug] || [];

  return (
    <div className="space-y-6">
      <Button variant="link" className="pl-0 text-primary hover:underline" onClick={() => router.back()}>
        <ArrowLeft className="h-5 w-5 mr-1" />
        Volver
      </Button>

      <div>
        <p className="text-sm text-muted-foreground">Nivel</p>
        <PageTitle className="mb-0 -mt-1">{levelName}</PageTitle>
      </div>

      {activities.length > 0 ? (
        <div className="space-y-3">
          {activities.map((activity) => (
            <Button
              key={activity.id}
              variant="secondary"
              className="w-full justify-start h-auto py-4 px-4 rounded-xl text-left shadow-sm hover:shadow-md transition-shadow"
              asChild
            >
              <Link href={`/activity/${activity.id}`} className="flex items-center gap-3">
                <PlayCircle className="h-6 w-6 text-secondary-foreground/80" />
                <span className="font-semibold text-secondary-foreground">{activity.title}</span>
              </Link>
            </Button>
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground py-8">
          No activities found for this level.
        </p>
      )}

      <div className="text-center mt-8 pb-4">
        <span className="text-muted-foreground">¿Tienes una idea? </span>
        <Link href="#" className="text-primary hover:underline font-medium">
          Escríbenos
        </Link>
      </div>
    </div>
  );
}

    