
'use client';
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { YujuSVG } from '@/components/icons/YujuSVG'; 
import { FelizSVG } from '@/components/icons/FelizSVG';
import { useAccessibility } from '@/contexts/AccessibilityContext'; 
import { useEffect, useState } from 'react'; 

export default function SplashScreenPage() {
  const { language } = useAccessibility(); 
  const [mounted, setMounted] = useState(false); 
  useEffect(() => setMounted(true), []); 

  if (!mounted) { 
    return null;
  }

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-primary p-6 space-y-8 text-center">
      <div className="absolute top-6 left-6">
        <span className="text-lg font-semibold text-primary-foreground">
          {language === 'es' ? 'Kids by Idiomania' : 'Kids by Idiomania'}
        </span>
      </div>

      <div className="space-y-4">
        <h1 className="text-5xl font-bold text-primary-foreground font-headline">
          {language === 'es' ? 'Enseña inglés jugando' : 'Teach English Through Play'}
        </h1>
        <p className="text-lg text-primary-foreground/90 max-w-md mx-auto">
          {language === 'es' ? 'Una aventura divertida y educativa para aprender inglés.' : 'A fun and educational adventure to learn English.'}
        </p>
      </div>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-8 w-full max-w-2xl my-6">
        <YujuSVG
          width={250} 
          height={250} 
          className="shadow-lg"
        />
        <FelizSVG
          width={250} 
          height={250} 
          className="shadow-lg hidden sm:block"
        />
      </div>

      <div className="flex flex-col space-y-4 w-full max-w-xs">
        <Button asChild size="lg" className="rounded-full px-8 py-6 text-lg w-full bg-card text-primary hover:bg-card/90">
          <Link href="/login">{language === 'es' ? 'Iniciar Sesión' : 'Log In'}</Link>
        </Button>
        <Button asChild variant="link" size="lg" className="text-primary-foreground hover:text-primary-foreground/80 text-lg">
          <Link href="/activities">{language === 'es' ? 'Ingresar como Invitado' : 'Enter as Guest'}</Link>
        </Button>
      </div>
    </div>
  );
}
