
'use client';

import type { ReactNode } from 'react';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type ThemeMode = 'light' | 'dark';
export type Language = 'es' | 'en';

export interface AccessibilitySettings {
  isZoomEnabled: boolean;
  isNarratorEnabled: boolean;
  isHighContrastEnabled: boolean;
  themeMode: ThemeMode;
  language: Language;
}

interface AccessibilityContextType extends AccessibilitySettings {
  setZoomEnabled: (enabled: boolean) => void;
  setNarratorEnabled: (enabled: boolean) => void;
  setHighContrastEnabled: (enabled: boolean) => void;
  setThemeMode: (theme: ThemeMode) => void;
  setLanguage: (language: Language) => void;
}

const defaultSettings: AccessibilitySettings = {
  isZoomEnabled: false,
  isNarratorEnabled: false,
  isHighContrastEnabled: false,
  themeMode: 'light',
  language: 'es',
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(defaultSettings);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const storedSettings = localStorage.getItem('accessibilitySettings');
    if (storedSettings) {
      try {
        const parsedSettings = JSON.parse(storedSettings);
        // Ensure all keys from defaultSettings are present
        const validatedSettings = { ...defaultSettings, ...parsedSettings };
        setSettings(validatedSettings);
      } catch (error) {
        console.error("Error parsing accessibility settings from localStorage", error);
        // Fallback to default if parsing fails
        setSettings(defaultSettings);
      }
    } else {
       setSettings(defaultSettings);
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('accessibilitySettings', JSON.stringify(settings));
    }
  }, [settings, isInitialized]);

  const setZoomEnabled = useCallback((enabled: boolean) => {
    setSettings(s => ({ ...s, isZoomEnabled: enabled }));
  }, []);

  const setNarratorEnabled = useCallback((enabled: boolean) => {
    setSettings(s => ({ ...s, isNarratorEnabled: enabled }));
  }, []);

  const setHighContrastEnabled = useCallback((enabled: boolean) => {
    setSettings(s => ({ ...s, isHighContrastEnabled: enabled }));
  }, []);

  const setThemeMode = useCallback((theme: ThemeMode) => {
    setSettings(s => ({ ...s, themeMode: theme }));
  }, []);

  const setLanguage = useCallback((language: Language) => {
    setSettings(s => ({ ...s, language: language }));
  }, []);
  
  const value = {
    ...settings,
    setZoomEnabled,
    setNarratorEnabled,
    setHighContrastEnabled,
    setThemeMode,
    setLanguage,
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}
