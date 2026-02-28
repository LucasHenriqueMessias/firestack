import { useEffect } from 'react';
import { analytics } from '@/lib/firebase';
import { logEvent } from 'firebase/analytics';

// Hook para rastrear eventos do Firebase Analytics
export const useFirebaseAnalytics = () => {
  useEffect(() => {
    // Registra que a página foi carregada
    if (analytics) {
      logEvent(analytics, 'page_view', {
        page_title: document.title,
        page_location: window.location.href,
      });
    }
  }, []);

  // Função para rastrear eventos personalizados
  const trackEvent = (eventName: string, eventParameters?: Record<string, any>) => {
    if (analytics) {
      logEvent(analytics, eventName, eventParameters);
    }
  };

  // Função para rastrear conversões
  const trackConversion = (action: string, value?: number) => {
    if (analytics) {
      logEvent(analytics, 'conversion', {
        action,
        value,
        currency: 'BRL',
      });
    }
  };

  // Função para rastrear cliques em botões
  const trackButtonClick = (buttonName: string, location: string) => {
    if (analytics) {
      logEvent(analytics, 'button_click', {
        button_name: buttonName,
        location,
      });
    }
  };

  // Função para rastrear visualizações de seções
  const trackSectionView = (sectionName: string) => {
    if (analytics) {
      logEvent(analytics, 'section_view', {
        section_name: sectionName,
      });
    }
  };

  return {
    trackEvent,
    trackConversion,
    trackButtonClick,
    trackSectionView,
  };
};
