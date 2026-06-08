
'use client';

import Link from 'next/link';
import { UserCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAccessibility } from '@/contexts/AccessibilityContext'; // Added
import { useEffect, useState } from 'react'; // Added

export default function ProfilePage() {
  const { language } = useAccessibility(); // Added
  const [mounted, setMounted] = useState(false); // Added
  useEffect(() => setMounted(true), []); // Added

  const userName = "Maria"; // Replace with actual user data
  const activitiesCompleted = 34;
  const totalActivities = 100;

  if (!mounted) { // Added
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-start min-h-[calc(100vh-var(--header-height)-var(--bottom-nav-height))] pt-8 space-y-6 px-4 text-center">
      
      <div className="bg-secondary/70 p-6 rounded-xl shadow-md">
        <UserCircle2 className="h-24 w-24 text-primary" />
      </div>

      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-primary font-headline">{userName}</h1>
        <Link href="#" className="text-sm text-muted-foreground hover:underline">
          {language === 'es' ? 'Editar Perfil' : 'Edit Profile'}
        </Link>
      </div>

      <p className="text-lg text-primary font-medium">
        {activitiesCompleted}/{totalActivities} {language === 'es' ? 'actividades' : 'activities'}
      </p>

      <div className="w-full max-w-xs space-y-3">
        <Button asChild variant="secondary" size="lg" className="w-full rounded-xl py-3 text-base">
          <Link href="/accessibility-settings">{language === 'es' ? 'Accesibilidad' : 'Accessibility'}</Link>
        </Button>
        <Button asChild variant="secondary" size="lg" className="w-full rounded-xl py-3 text-base">
          <Link href="#">{language === 'es' ? 'Notificaciones' : 'Notifications'}</Link>
        </Button>
        <Button asChild variant="secondary" size="lg" className="w-full rounded-xl py-3 text-base">
          <Link href="#">{language === 'es' ? 'Feedback y opiniones' : 'Feedback & Reviews'}</Link>
        </Button>
      </div>

      <div className="pt-4">
        <Link href="#" className="text-primary hover:underline font-medium">
          {language === 'es' ? 'Cerrar Sesión' : 'Log Out'}
        </Link>
      </div>
    </div>
  );
}
