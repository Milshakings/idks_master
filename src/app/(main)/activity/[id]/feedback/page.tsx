
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Frown, Meh, Smile } from 'lucide-react';
import { cn } from '@/lib/utils';

type RatingOption = 'sad' | 'neutral' | 'happy' | null;

export default function ActivityFeedbackPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [selectedRating, setSelectedRating] = useState<RatingOption>(null);

  const handleRatingSelect = (rating: RatingOption) => {
    setSelectedRating(rating);
  };

  const ratingOptions = [
    {
      value: 'sad' as RatingOption,
      icon: Frown,
      color: 'bg-red-500', // Using standard Tailwind red
      hoverColor: 'hover:bg-red-600',
      selectedColor: 'ring-red-500',
      label: 'Sad',
    },
    {
      value: 'neutral' as RatingOption,
      icon: Meh,
      color: 'bg-yellow-400', // Using standard Tailwind yellow
      hoverColor: 'hover:bg-yellow-500',
      selectedColor: 'ring-yellow-400',
      label: 'Neutral',
    },
    {
      value: 'happy' as RatingOption,
      icon: Smile,
      color: 'bg-green-500', // Using standard Tailwind green
      hoverColor: 'hover:bg-green-600',
      selectedColor: 'ring-green-500',
      label: 'Happy',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-secondary p-6">
      <header className="mb-8">
        <Button
          variant="link"
          size="icon" 
          className="text-primary -ml-2" // Adjusted padding for icon button
          onClick={() => router.back()}
          aria-label="Volver"
        >
          <ArrowLeft className="h-7 w-7" />
        </Button>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center space-y-10 text-center">
        <h1 className="text-4xl font-bold text-primary font-headline">
          ¿Cómo valoras esta Actividad?
        </h1>

        <div className="flex space-x-6">
          {ratingOptions.map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.value}
                onClick={() => handleRatingSelect(option.value)}
                className={cn(
                  'w-24 h-24 rounded-full flex items-center justify-center transition-all duration-200 ease-in-out transform hover:scale-110',
                  option.color,
                  option.hoverColor,
                  selectedRating === option.value
                    ? `ring-4 ${option.selectedColor} ring-offset-2 ring-offset-secondary scale-110`
                    : 'ring-0',
                )}
                aria-label={`Rate as ${option.label}`}
              >
                <Icon className="h-12 w-12 text-white" strokeWidth={1.5}/>
              </button>
            );
          })}
        </div>
      </main>

      <footer className="mt-12 space-y-4 w-full max-w-xs mx-auto">
        <Button
          size="lg"
          className="w-full rounded-full px-8 py-6 text-lg"
          onClick={() => {
            // Navigate to review writing page or open modal
            // Example: router.push(`/activity/${params.id}/review?rating=${selectedRating}`);
            console.log('Selected rating:', selectedRating);
          }}
          disabled={!selectedRating}
        >
          Escribir reseña
        </Button>
        <Button
          variant="secondary" // Changed from outline to secondary
          size="lg"
          className="w-full rounded-full px-8 py-6 text-lg" // Removed specific border/text color classes
           onClick={() => router.back()}
        >
          Volver
        </Button>
      </footer>
    </div>
  );
}
