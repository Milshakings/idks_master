
'use client';

import { MotivadorSVG } from '@/components/icons/MotivadorSVG';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PageTitle } from '@/components/shared/page-title';
import { useRouter } from 'next/navigation';
import { useAccessibility, type ThemeMode, type Language as AppLanguage } from '@/contexts/AccessibilityContext'; 
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';


export default function AccessibilitySettingsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const {
    isZoomEnabled,
    setZoomEnabled,
    isNarratorEnabled,
    setNarratorEnabled,
    isHighContrastEnabled,
    setHighContrastEnabled,
    themeMode,
    setThemeMode,
    language, 
    setLanguage,
  } = useAccessibility();

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);


  const handleContinue = () => {
    router.push('/home'); 
  };

  const handleNarratorToggle = (enabled: boolean) => {
    setNarratorEnabled(enabled);
    if (enabled) {
      toast({
        title: language === 'es' ? "Modo Narrador Activado en la App" : "Narrator Mode Activated in App",
        description: language === 'es' ? "Para escuchar el contenido, activa el lector de pantalla de tu sistema o navegador (ej. ChromeVox con Ctrl+Alt+Z, VoiceOver en Mac, NVDA en Windows)." : "To hear content, activate your system or browser's screen reader (e.g., ChromeVox with Ctrl+Alt+Z, VoiceOver on Mac, NVDA on Windows).",
        duration: 9000,
      });
    } else {
      toast({
        title: language === 'es' ? "Modo Narrador Desactivado en la App" : "Narrator Mode Deactivated in App",
        description: language === 'es' ? "La preferencia de narrador para esta aplicación ha sido desactivada." : "The narrator preference for this app has been deactivated.",
      });
    }
  };

  if (!mounted) {
    return null; 
  }

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-background p-6 space-y-8">
      <div className="absolute top-8 sm:top-16">
        <MotivadorSVG
          width={120}
          height={120}
          className="shadow-lg"
        />
      </div>

      <div className="w-full max-w-sm space-y-10 pt-24 sm:pt-32">
        <PageTitle className="text-center !text-5xl">
          {language === 'es' ? 'Accesibilidad' : 'Accessibility'}
        </PageTitle>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Label htmlFor="zoom-toggle" className="text-xl text-primary font-medium">
              {language === 'es' ? 'Zoom de texto' : 'Text Zoom'}
            </Label>
            <Switch
              id="zoom-toggle"
              name="zoom-toggle"
              checked={isZoomEnabled}
              onCheckedChange={setZoomEnabled}
              aria-label={language === 'es' ? "Alternar zoom de texto" : "Toggle text zoom"}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="narrator-toggle" className="text-xl text-primary font-medium">
              {language === 'es' ? 'Lectura de voz' : 'Voice Narrator'}
            </Label>
            <Switch
              id="narrator-toggle"
              name="narrator-toggle"
              checked={isNarratorEnabled}
              onCheckedChange={handleNarratorToggle}
              aria-label={language === 'es' ? "Alternar narrador de voz" : "Toggle voice narrator"}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="contrast-toggle" className="text-xl text-primary font-medium">
              {language === 'es' ? 'Mayor contraste' : 'High Contrast'}
            </Label>
            <Switch
              id="contrast-toggle"
              name="contrast-toggle"
              checked={isHighContrastEnabled}
              onCheckedChange={setHighContrastEnabled}
              aria-label={language === 'es' ? "Alternar contraste alto" : "Toggle high contrast"}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="theme-select" className="text-xl text-primary font-medium">
              {language === 'es' ? 'Tema interfaz' : 'Interface Theme'}
            </Label>
            <Select value={themeMode} onValueChange={(value) => setThemeMode(value as ThemeMode)}>
              <SelectTrigger id="theme-select" className="w-[120px] rounded-lg bg-secondary text-primary focus:ring-primary text-lg py-2 h-auto" aria-label={language === 'es' ? 'Seleccionar tema de interfaz' : 'Select interface theme'}>
                <SelectValue placeholder={language === 'es' ? 'Tema' : 'Theme'} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light" className="text-lg">{language === 'es' ? 'Claro' : 'Light'}</SelectItem>
                <SelectItem value="dark" className="text-lg">{language === 'es' ? 'Oscuro' : 'Dark'}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="language-select" className="text-xl text-primary font-medium">
              {language === 'es' ? 'Idioma' : 'Language'}
            </Label>
            <Select value={language} onValueChange={(value) => setLanguage(value as AppLanguage)}>
              <SelectTrigger id="language-select" className="w-[120px] rounded-lg bg-secondary text-primary focus:ring-primary text-lg py-2 h-auto" aria-label={language === 'es' ? 'Seleccionar idioma' : 'Select language'}>
                <SelectValue placeholder={language === 'es' ? 'Idioma' : 'Language'} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="es" className="text-lg">Español</SelectItem>
                <SelectItem value="en" className="text-lg">English</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          onClick={handleContinue}
          size="lg"
          className="w-full rounded-full py-7 text-xl mt-10"
        >
          {language === 'es' ? 'Continuar' : 'Continue'}
        </Button>
      </div>
    </div>
  );
}
