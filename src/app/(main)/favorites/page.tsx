
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PageTitle } from '@/components/shared/page-title';
import { HeartCrack, PlayCircle } from 'lucide-react';

interface FavoriteActivity {
  id: string;
  title: string;
  // Add any other relevant fields if needed for linking or display
}

// Mock data for favorite activities - replace with actual data fetching
const mockFavoriteActivities: FavoriteActivity[] = [
  { id: 'greetings101', title: 'Greetings and Introductions' },
  { id: 'colorshapes202', title: 'Colors and Shapes' },
  { id: 'numbers303', title: 'Numbers and Counting' },
  { id: 'alphabet404', title: 'The Alphabet and Phonics' },
  { id: 'bodyparts505', title: 'Parts of the Body and Senses' },
];

export default function FavoritesPage() {
  const [favoriteActivities, setFavoriteActivities] = useState<FavoriteActivity[]>([]);

  useEffect(() => {
    // Simulate fetching favorites.
    // In a real app, this would come from user data or local storage.
    setFavoriteActivities(mockFavoriteActivities); 
  }, []);
  
  // In a real app, you would have a function to remove from favorites, 
  // which would update the state and backend/local storage.
  // const removeFromFavorites = (id: string) => { ... };

  return (
    <div className="space-y-8">
      <PageTitle>Favoritos</PageTitle>
      
      {favoriteActivities.length > 0 ? (
        <div className="space-y-3">
          {favoriteActivities.map(activity => (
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
        <div className="flex flex-col items-center justify-center text-center py-12">
          <HeartCrack className="w-20 h-20 text-muted-foreground/50 mb-4" />
          <p className="text-xl text-muted-foreground">Aún no tienes actividades favoritas.</p>
          <p className="text-sm text-muted-foreground">¡Explora las actividades y toca el corazón para guardarlas aquí!</p>
        </div>
      )}

      <div className="text-center mt-8">
        <Link href="/activities" className="text-primary hover:underline font-medium">
          Explorar más
        </Link>
      </div>
    </div>
  );
}
