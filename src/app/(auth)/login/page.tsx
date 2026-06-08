
'use client';

import { useState, useEffect } from 'react'; 
import Link from 'next/link';
import { GuinoSVG } from '@/components/icons/GuinoSVG';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff } from 'lucide-react';
import { PageTitle } from '@/components/shared/page-title';
import { useAccessibility } from '@/contexts/AccessibilityContext'; 

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const { language } = useAccessibility(); 
  const [mounted, setMounted] = useState(false); 
  useEffect(() => setMounted(true), []); 

  if (!mounted) { 
    return null;
  }

  return (
    <div className="w-full max-w-md space-y-6 p-4 sm:p-8 rounded-xl bg-background shadow-xl">
      <div className="text-center">
        <GuinoSVG
          width={100}
          height={100}
          className="mx-auto mb-4"
        />
        <PageTitle>{language === 'es' ? 'Hola de nuevo' : 'Welcome Back'}</PageTitle>
      </div>

      <form className="space-y-6">
        <div>
          <Label htmlFor="email">{language === 'es' ? 'Email *' : 'Email *'}</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder={language === 'es' ? 'nombre@ejemplo.com' : 'name@example.com'}
            className="mt-1 bg-secondary rounded-lg"
          />
        </div>

        <div className="relative">
          <Label htmlFor="password">{language === 'es' ? 'Contraseña *' : 'Password *'}</Label>
          <Input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            placeholder={language === 'es' ? 'min. 8 carácteres' : 'min. 8 characters'}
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
        
        <div className="space-y-4 pt-2">
          <Button type="submit" className="w-full rounded-full text-lg py-3">
            {language === 'es' ? 'Ingresar' : 'Log In'}
          </Button>
        </div>
      </form>
      
      <div className="text-center">
        <Link href="#" className="text-sm text-primary hover:underline">
         {language === 'es' ? '¿Olvidaste tu contraseña?' : 'Forgot your password?'}
        </Link>
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {language === 'es' ? '¿No tienes una cuenta?' : "Don't have an account?"}{' '}
        <Link href="/register" className="font-medium text-primary hover:underline">
          {language === 'es' ? 'Regístrate' : 'Sign Up'}
        </Link>
      </p>
    </div>
  );
}
