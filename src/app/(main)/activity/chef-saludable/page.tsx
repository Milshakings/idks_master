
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
  id: 'chef-saludable',
  level: 'Segundo Básico',
  title: 'CHEF SALUDABLE',
  videoUrl: 'https://www.youtube.com/embed/9ip_KcwK-20',
  objective: 'Fomentar la creatividad y el conocimiento sobre alimentos saludables a través de la preparación de recetas sencillas en inglés. Integrar el aprendizaje práctico y el juego simbólico.',
  materials: [
    'Ingredientes para recetas sencillas (frutas, verduras, pan, etc.)',
    'Utensilios de cocina seguros para niños (cuchillos de plástico, tablas de cortar, cuencos)',
    'Tarjetas con nombres de alimentos e ingredientes en inglés',
    'Delantales y gorros de chef (opcional)',
  ],
  instructions: {
    steps: [
      'Introducir el vocabulario de los alimentos e ingredientes en inglés.',
      'Presentar una receta sencilla (ej. brochetas de frutas, ensalada simple).',
      'Los niños siguen las instrucciones (verbales y/o visuales) para preparar la receta, nombrando los ingredientes y acciones en inglés.',
      'Fomentar la colaboración y el compartir el resultado final.',
      'Limpiar y organizar el espacio de trabajo.',
    ],
    scoring: [], // Typically less emphasis on scoring in Montessori/Waldorf
    winningCondition: 'El objetivo es la participación, el proceso de creación y el aprendizaje experiencial.',
  },
  methodology: 'Combinación de Montessori (aprendizaje práctico, autonomía, uso de materiales concretos) y Waldorf (énfasis en la imaginación, el ritmo y las artes prácticas). Se busca un aprendizaje integral y lúdico.',
  evaluation: [
    'El niño nombra correctamente al menos 5-7 ingredientes o utensilios en inglés.',
    'El niño sigue instrucciones sencillas para completar la receta.',
    'El niño participa activamente y muestra interés en la actividad.',
    'El niño colabora con sus compañeros.',
  ],
};

export default function ChefSaludablePage() {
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
            {activity.instructions.winningCondition && <p className="mt-2">{activity.instructions.winningCondition}</p>}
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
