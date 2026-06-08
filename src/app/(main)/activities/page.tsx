
'use client';

import { useState } from 'react';
import { ActivityCard, type Activity } from '@/components/learning/activity-card';
import { PageTitle } from '@/components/shared/page-title';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

const initialActivities: Activity[] = [
  { id: '1', title: 'Alphabet Adventure', description: 'Learn letters with fun animations and sounds.', category: 'Literacy', imageUrl: 'https://placehold.co/400x250.png', aiHint: 'alphabet blocks', ageGroup: '3-5', isFavorite: false },
  { id: '2', title: 'Number Ninjas', description: 'Practice counting and basic math skills.', category: 'Numeracy', imageUrl: 'https://placehold.co/400x250.png', aiHint: 'counting numbers', ageGroup: '4-6', isFavorite: true },
  { id: '3', title: 'Shape Shifters', description: 'Identify and draw various shapes.', category: 'Cognitive', imageUrl: 'https://placehold.co/400x250.png', aiHint: 'geometric shapes', ageGroup: '3-5', isFavorite: false },
  { id: '4', title: 'Story Weavers', description: 'Create your own stories with interactive prompts.', category: 'Creativity', imageUrl: 'https://placehold.co/400x250.png', aiHint: 'storybook illustration', ageGroup: '5-7', isFavorite: false },
  { id: '5', title: 'Color Creators', description: 'Mix colors and learn about the color wheel.', category: 'Art', imageUrl: 'https://placehold.co/400x250.png', aiHint: 'paint palette', ageGroup: '4-7', isFavorite: true },
  { id: '6', title: 'Animal Kingdom', description: 'Discover different animals and their habitats.', category: 'Science', imageUrl: 'https://placehold.co/400x250.png', aiHint: 'jungle animals', ageGroup: '4-6', isFavorite: false },
  { 
    id: 'carrera-alimentos-saludables', 
    title: 'CARRERA DE ALIMENTOS SALUDABLES', 
    description: 'Aprende a clasificar frutas y verduras y sus nombres en inglés mediante un divertido juego de carreras.', 
    category: 'Gamificación', 
    imageUrl: 'https://placehold.co/400x250.png', 
    aiHint: 'healthy food race', 
    ageGroup: '6-7', 
    isFavorite: false 
  },
  {
    id: 'gira-la-ruleta-saludable',
    title: 'GIRA LA RULETA SALUDABLE',
    description: 'Descubre alimentos saludables en inglés con una divertida ruleta interactiva.',
    category: 'Montessori',
    imageUrl: 'https://placehold.co/400x250.png',
    aiHint: 'healthy food spinner',
    ageGroup: '5-7',
    isFavorite: false,
  },
  {
    id: 'chef-saludable',
    title: 'CHEF SALUDABLE',
    description: 'Prepara recetas sencillas y aprende vocabulario de cocina en inglés.',
    category: 'Montessori & Waldorf',
    imageUrl: 'https://placehold.co/400x250.png',
    aiHint: 'kids cooking healthy',
    ageGroup: '7-8', 
    isFavorite: false,
  },
  {
    id: 'colorful-healthy-adventure',
    title: 'Colorful Healthy Adventure',
    description: 'Explore colors and healthy foods through a story-driven game in English.',
    category: 'Waldorf & Gamificación',
    imageUrl: 'https://placehold.co/400x250.png',
    aiHint: 'colorful food adventure',
    ageGroup: '7-8', // Corresponds to 2° Básico
    isFavorite: false,
  },
];

export default function ActivitiesPage() {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleFavorite = (id: string) => {
    setActivities(prevActivities =>
      prevActivities.map(activity =>
        activity.id === id ? { ...activity, isFavorite: !activity.isFavorite } : activity
      )
    );
  };

  const filteredActivities = activities.filter(activity =>
    activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    activity.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <PageTitle>Learning Activities</PageTitle>
      
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input 
          type="search"
          placeholder="Search activities..."
          className="pl-10 rounded-full focus:ring-accent"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredActivities.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredActivities.map(activity => (
            <ActivityCard key={activity.id} activity={activity} onToggleFavorite={toggleFavorite} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground">No activities found. Try a different search term!</p>
      )}
    </div>
  );
}

    