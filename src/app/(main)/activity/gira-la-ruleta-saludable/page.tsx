
'use client';

import { useState } from 'react';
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
import { ArrowLeft, Share2, Heart } from 'lucide-react';

const activityData = {
  id: 'gira-la-ruleta-saludable',
  level: 'Primero Básico',
  title: 'GIRA LA RULETA SALUDABLE',
  videoUrl: 'https://www.youtube.com/embed/bSFUpDSn7pk',
  objective: 'Familiarizar a los niños con los nombres de alimentos saludables en inglés y fomentar la toma de decisiones a través del juego de la ruleta.',
  materials: [
    'Ruleta de alimentos saludables (físicos o digitales)',
    'Tarjetas de imágenes de alimentos',
    'Marcadores o fichas',
  ],
  instructions: {
    steps: [
      'El niño gira la ruleta.',
      'Identifica el alimento en el que se detiene la ruleta.',
      'Dice el nombre del alimento en inglés.',
      'Opcional: Realiza una acción relacionada (ej. simular comerlo, encontrar una tarjeta con el mismo alimento).',
    ],
    scoring: [], // No scoring details provided for this one
    winningCondition: 'El objetivo principal es la participación y el aprendizaje, no la competencia.',
  },
  methodology: 'Método Montessori, enfocado en el aprendizaje autodirigido, la exploración sensorial y la manipulación de materiales concretos.',
  evaluation: [
    'El niño nombra correctamente al menos 3-5 alimentos en inglés.',
    'El niño participa activamente en el juego de la ruleta.',
  ],
};

export default function GiraLaRuletaSaludablePage() {
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(false);
  
  const activity = activityData;

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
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
        <CardContent className="p-0 sm:p-2 aspect-video">
          <iframe 
            width="100%" 
            height="100%" 
            src={activity.videoUrl} 
            title={activity.title} 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="rounded-lg"
          ></iframe>
        </CardContent>
      </Card>

      <Accordion type="single" collapsible className="w-full space-y-3" defaultValue="objective">
        <AccordionItem value="objective" className="bg-card border border-border rounded-lg shadow-sm">
          <AccordionTrigger className="px-4 py-3 text-lg font-semibold text-primary hover:no-underline [&[data-state=open]>svg]:text-primary">
            Objetivo
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-muted-foreground">
            {activity.objective}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="materials" className="bg-card border border-border rounded-lg shadow-sm">
          <AccordionTrigger className="px-4 py-3 text-lg font-semibold text-primary hover:no-underline [&[data-state=open]>svg]:text-primary">
            Materiales
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-muted-foreground">
            <ul className="list-disc pl-5 space-y-1">
              {activity.materials.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="instructions" className="bg-card border border-border rounded-lg shadow-sm">
          <AccordionTrigger className="px-4 py-3 text-lg font-semibold text-primary hover:no-underline [&[data-state=open]>svg]:text-primary">
            Instrucciones (Método)
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-muted-foreground space-y-2">
            <ul className="list-disc pl-5 space-y-1">
              {activity.instructions.steps.map((step, index) => (
                <li key={`step-${index}`}>{step}</li>
              ))}
            </ul>
            {activity.instructions.winningCondition && <p>{activity.instructions.winningCondition}</p>}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="methodology" className="bg-card border border-border rounded-lg shadow-sm">
          <AccordionTrigger className="px-4 py-3 text-lg font-semibold text-primary hover:no-underline [&[data-state=open]>svg]:text-primary">
            Metodología Aplicada
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-muted-foreground">
            {activity.methodology}
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="evaluation" className="bg-card border border-border rounded-lg shadow-sm">
          <AccordionTrigger className="px-4 py-3 text-lg font-semibold text-primary hover:no-underline [&[data-state=open]>svg]:text-primary">
            Indicadores de Éxito (Evaluación)
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-muted-foreground">
            <ul className="list-disc pl-5 space-y-1">
              {activity.evaluation.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      
      <Separator className="my-6" />

      <div className="text-center">
        <Link href={`/activity/${activity.id}/feedback`} className="text-sm text-primary hover:underline">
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
