
'use client';

import { useState, useEffect } from 'react'; 
import Link from 'next/link';
import { MotivadorSVG } from '@/components/icons/MotivadorSVG'; 
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff } from 'lucide-react';
import { PageTitle } from '@/components/shared/page-title';
import { useAccessibility } from '@/contexts/AccessibilityContext'; 

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const { language } = useAccessibility(); 
  const [mounted, setMounted] = useState(false); 
  useEffect(() => setMounted(true), []); 

  if (!mounted) { 
    return null;
  }

  return (
    <div className="w-full max-w-md space-y-8 p-4 sm:p-8 rounded-xl bg-background shadow-xl">
      <div className="text-center">
         <MotivadorSVG
          width={100}
          height={100}
          className="mx-auto mb-4"
        />
        <PageTitle>{language === 'es' ? 'Regístrate' : 'Sign Up'}</PageTitle>
      </div>

      <form className="space-y-6">
        <div>
          <Label htmlFor="fullName">{language === 'es' ? 'Nombre Completo *' : 'Full Name *'}</Label>
          <Input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            className="mt-1 bg-secondary rounded-lg"
          />
        </div>
        <div>
          <Label htmlFor="email">{language === 'es' ? 'Email *' : 'Email *'}</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-1 bg-secondary rounded-lg"
          />
        </div>

        <div className="relative">
          <Label htmlFor="password">{language === 'es' ? 'Contraseña *' : 'Password *'}</Label>
          <Input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            required
            placeholder={language === 'es' ? 'min. 8 caracteres' : 'min. 8 characters'}
            className="mt-1 bg-secondary rounded-lg pr-10"
          />
           <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 top-6 flex items-center pr-3 text-muted-foreground hover:text-foreground"
            aria-label={showPassword ? (language === 'es' ? "Ocultar contraseña" : "Hide password") : (language === 'es' ? "Mostrar contraseña" : "Show password")}
          >
            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>

        <div>
          <Button type="submit" className="w-full rounded-full text-lg py-3">
            {language === 'es' ? 'Crear cuenta' : 'Create Account'}
          </Button>
        </div>
      </form>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        {language === 'es' ? '¿Ya tienes una cuenta?' : 'Already have an account?'}{' '}
        <Link href="/login" className="font-medium text-primary hover:underline">
          {language === 'es' ? 'Ingresa' : 'Log In'}
        </Link>
      </p>
    </div>
  );
}
