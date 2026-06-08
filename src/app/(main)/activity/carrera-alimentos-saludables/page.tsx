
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
  id: 'carrera-alimentos-saludables',
  level: 'Primero Básico',
  title: 'CARRERA DE ALIMENTOS SALUDABLES',
  videoUrl: 'https://www.youtube.com/embed/Vv6xg2O4C9A',
  objective: 'Los niños aprenderán a clasificar frutas y verduras por categorías y asociarlas con su nombre en inglés.',
  materials: [
    'Ruleta de frutas y verduras',
    'Tarjetas con nombres en inglés y en español',
  ],
  instructions: { // Mapped from "Método"
    steps: [
      'Se dividirá la clase en equipos.',
      'Un equipo girará la ruleta y, cuando se detenga en una fruta o verdura, el equipo contrario deberá decir su nombre en inglés y clasificarla como "fruit" o "vegetable".',
      'Para tener puntos, los equipos deben formar oraciones sencillas en inglés:',
    ],
    scoring: [
      'Decir la palabra: 1 punto',
      'Clasificarla: 2 puntos',
      'Hacer una oración (ejemplo: "I like apples"): 4 puntos',
    ],
    winningCondition: 'Gana el equipo que logre clasificar correctamente todas las frutas y verduras o logre 30 puntos primero.',
  },
  methodology: 'Gamificación, combinando la competencia con el uso del inglés de forma sencilla.', // Mapped from "Metodología aplicada"
  evaluation: [ // Mapped from "Indicadores de éxito"
    'El 90% de los estudiantes puede clasificar correctamente al menos 5 alimentos en "fruit" o "vegetable".',
    'El 85% de los estudiantes puede formar una oración simple con una fruta o verdura en inglés.',
  ],
};

export default function CarreraAlimentosSaludablesPage() {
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

      <Accordion type="single" collapsible className="w-full space-y-3" defaultValue="instructions">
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
                <li key={`step-${index}`}>{step}
                  {index === 2 && ( // For the scoring part
                    <ul className="list-circle pl-5 mt-1 space-y-0.5">
                      {activity.instructions.scoring.map((scoreItem, scoreIndex) => (
                        <li key={`score-${scoreIndex}`}>{scoreItem}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <p>{activity.instructions.winningCondition}</p>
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
