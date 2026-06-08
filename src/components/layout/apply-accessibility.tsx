
'use client';

import { useEffect } from 'react';
import { useAccessibility } from '@/contexts/AccessibilityContext';

export function ApplyAccessibility() {
  const { isZoomEnabled, isHighContrastEnabled, themeMode, language } = useAccessibility();

  useEffect(() => {
    const htmlElement = document.documentElement;

    // Apply theme and contrast
    htmlElement.classList.remove('light', 'dark', 'high-contrast-light', 'high-contrast-dark', 'text-zoom-active');
    
    if (isHighContrastEnabled) {
      htmlElement.classList.add(themeMode === 'light' ? 'high-contrast-light' : 'high-contrast-dark');
    } else {
      htmlElement.classList.add(themeMode);
    }

    // Apply text zoom
    if (isZoomEnabled) {
      htmlElement.classList.add('text-zoom-active');
    }

    // Apply language
    htmlElement.lang = language;

  }, [isZoomEnabled, isHighContrastEnabled, themeMode, language]);

  return null; // This component does not render anything itself
}
