
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Share2, Heart, ChevronDown } from 'lucide-react';

// Mock data - in a real app, this would be fetched based on params.id
const mockActivityData = {
  id: 'greetings101',
  level: 'Primero Básico',
  title: 'Greetings and Introductions',
  mainContent: 'Hello! Good Morning!',
  mainContentImageUrl: 'https://placehold.co/200x150.png',
  mainContentImageAiHint: 'friendly character waving',
  instructions: 'Listen to the audio and repeat the greetings. Try to use them with your family!',
  objective: 'Learn common English greetings and how to introduce oneself.',
  method: 'Interactive audio lessons, picture matching, and simple role-playing.',
  methodology: 'Communicative Language Teaching (CLT) with elements of Total Physical Response (TPR).',
  evaluation: 'Ability to respond to greetings and introduce oneself in a short, recorded video or audio.',
};

export default function ActivityDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(false);
  
  // In a real app, you would fetch activityData based on params.id
  const activity = mockActivityData;

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    // Here you would typically update user's favorites in a database or local storage
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="link" className="pl-0 text-primary hover:underline" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5 mr-1" />
          Volver
        </Button>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-accent/20">
            <Share2 className="h-6 w-6 text-primary" />
            <span className="sr-only">Share</span>
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-accent/20" onClick={toggleFavorite}>
            <Heart className={`h-6 w-6 ${isFavorite ? 'fill-primary text-primary' : 'text-primary'}`} />
            <span className="sr-only">{isFavorite ? 'Remove from favorites' : 'Add to favorites'}</span>
          </Button>
        </div>
      </div>

      <div>
        <p className="text-sm text-muted-foreground">{activity.level}</p>
        <h1 className="text-3xl font-bold text-primary font-headline">{activity.title}</h1>
      </div>

      <Card className="bg-accent/10 border-accent/30 rounded-xl shadow-lg">
        <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-center text-center sm:text-left space-y-4 sm:space-y-0 sm:space-x-6">
          <Image
            src={activity.mainContentImageUrl}
            alt="Activity illustration"
            width={150}
            height={120}
            className="rounded-lg object-contain"
            data-ai-hint={activity.mainContentImageAiHint}
          />
          <p className="text-2xl font-semibold text-primary-foreground bg-primary py-3 px-5 rounded-lg">
            {activity.mainContent}
          </p>
        </CardContent>
      </Card>

      <Accordion type="single" collapsible className="w-full space-y-3">
        <AccordionItem value="instructions" className="bg-card border border-border rounded-lg shadow-sm">
          <AccordionTrigger className="px-4 py-3 text-lg font-semibold text-primary hover:no-underline [&[data-state=open]>svg]:text-primary">
            <div className="flex items-center">
              Instrucciones
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-muted-foreground">
            {activity.instructions}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="objective" className="bg-card border border-border rounded-lg shadow-sm">
          <AccordionTrigger className="px-4 py-3 text-lg font-semibold text-primary hover:no-underline [&[data-state=open]>svg]:text-primary">
            Objetivo
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-muted-foreground">
            {activity.objective}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="method" className="bg-card border border-border rounded-lg shadow-sm">
          <AccordionTrigger className="px-4 py-3 text-lg font-semibold text-primary hover:no-underline [&[data-state=open]>svg]:text-primary">
            Método
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-muted-foreground">
            {activity.method}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="methodology" className="bg-card border border-border rounded-lg shadow-sm">
          <AccordionTrigger className="px-4 py-3 text-lg font-semibold text-primary hover:no-underline [&[data-state=open]>svg]:text-primary">
            Metodología
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-muted-foreground">
            {activity.methodology}
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="evaluation" className="bg-card border border-border rounded-lg shadow-sm">
          <AccordionTrigger className="px-4 py-3 text-lg font-semibold text-primary hover:no-underline [&[data-state=open]>svg]:text-primary">
            Evaluación
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-muted-foreground">
            {activity.evaluation}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      
      <Separator className="my-6" />

      <div className="text-center">
        <Link href={`/activity/${params.id}/feedback`} className="text-sm text-primary hover:underline">
          ¿Cómo valoras esta actividad?
        </Link>
      </div>

      <div className="text-center mt-4 pb-4">
        <Link href="#" className="text-sm text-muted-foreground hover:text-primary hover:underline">
          Denunciar error
        </Link>
      </div>
    </div>
  );
}
