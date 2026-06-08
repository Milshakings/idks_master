
'use client';
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/shared/page-title";
import Link from "next/link";
import { FelizSVG } from '@/components/icons/FelizSVG'; 
import { UserCircle2, BookOpen, BarChart3 } from 'lucide-react';
import { useAccessibility } from '@/contexts/AccessibilityContext'; 
import { useEffect, useState } from 'react'; 

export default function HomePage() {
  const { language } = useAccessibility(); 
  const [mounted, setMounted] = useState(false); 
  useEffect(() => setMounted(true), []); 
  
  const userName = "Maria"; 

  if (!mounted) { 
    return null;
  }

  return (
    <div className="space-y-8 p-4 md:p-0">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-muted-foreground">
            {language === 'es' ? 'Hola de nuevo,' : 'Hello again,'}
          </p>
          <h2 className="text-2xl font-bold text-primary font-headline">{userName}</h2>
        </div>
        <UserCircle2 className="h-10 w-10 text-primary" />
      </div>

      <div className="bg-accent p-6 sm:p-8 rounded-xl shadow-xl text-accent-foreground relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-2xl font-semibold mb-2">
            {language === 'es' ? '¿Cómo quieres empezar tu aventura en inglés?' : 'How do you want to start your English adventure?'}
          </h3>
          <p className="text-base opacity-90">
            {language === 'es' ? 'Explora nuestras metodologías y niveles diseñados para ti.' : 'Explore our methodologies and levels designed for you.'}
          </p>
        </div>
        <FelizSVG
            width={120} 
            height={100} 
            className="absolute right-2 bottom-0 opacity-80 sm:opacity-100 -mb-2 sm:right-4"
          />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Button asChild variant="secondary" size="lg" className="h-auto py-4 rounded-xl shadow hover:shadow-md transition-shadow">
          <Link href="/methodologies" className="flex flex-col items-center text-center">
            <BookOpen className="h-8 w-8 mb-2 text-secondary-foreground" />
            <span className="font-semibold text-secondary-foreground">
              {language === 'es' ? 'Por Metodología' : 'By Methodology'}
            </span>
          </Link>
        </Button>
        <Button asChild variant="secondary" size="lg" className="h-auto py-4 rounded-xl shadow hover:shadow-md transition-shadow">
          <Link href="/levels" className="flex flex-col items-center text-center">
            <BarChart3 className="h-8 w-8 mb-2 text-secondary-foreground" />
            <span className="font-semibold text-secondary-foreground">
              {language === 'es' ? 'Por Nivel' : 'By Level'}
            </span>
          </Link>
        </Button>
      </div>

      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xl font-bold text-primary font-headline">
            {language === 'es' ? 'Recientes' : 'Recents'}
          </h3>
          <Link href="/activities" className="text-sm text-primary hover:underline">
            {language === 'es' ? 'Ver más' : 'View More'}
          </Link>
        </div>
        <div className="flex space-x-4 overflow-x-auto pb-4">
          {[1, 2, 3, 4].map(item => (
            <div key={item} className="min-w-[150px] h-[100px] bg-secondary rounded-lg shadow p-3 flex flex-col justify-between">
              <p className="text-sm font-medium text-secondary-foreground">
                {language === 'es' ? `Actividad ${item}` : `Activity ${item}`}
              </p>
              <span className="text-xs text-muted-foreground">
                {language === 'es' ? 'Hace 2 días' : '2 days ago'} 
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
