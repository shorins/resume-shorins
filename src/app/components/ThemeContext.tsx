"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type UniverseType = 'professional' | 'personal';

interface ThemeContextType {
  universe: UniverseType;
  toggleUniverse: () => void;
  setUniverse: (universe: UniverseType) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [universe, setUniverseState] = useState<UniverseType>('professional');

  useEffect(() => {
    // Получаем сохраненную тему при монтировании на клиенте
    const getStoredUniverse = () => {
      if (typeof window !== 'undefined') {
        if (window.location.pathname.startsWith('/personal')) {
          return 'personal';
        }
        if (typeof window.localStorage !== 'undefined' && typeof window.localStorage.getItem === 'function') {
          try {
            return window.localStorage.getItem('user-universe') as UniverseType | null;
          } catch (e) {
            console.warn('Failed to access localStorage:', e);
            return null;
          }
        }
      }
      return null;
    };

    const savedUniverse = getStoredUniverse();
    if (savedUniverse === 'professional' || savedUniverse === 'personal') {
      setUniverseState(savedUniverse);
      applyThemeClass(savedUniverse);
    } else {
      applyThemeClass('professional');
    }
  }, []);

  const applyThemeClass = (theme: UniverseType) => {
    if (typeof window === 'undefined') return;
    const root = window.document.documentElement;
    if (theme === 'personal') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  };

  const setUniverse = (newUniverse: UniverseType) => {
    setUniverseState(newUniverse);
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        window.localStorage.setItem('user-universe', newUniverse);
      } catch (e) {
        console.warn('Failed to save to localStorage:', e);
      }
    }
    
    // Используем View Transitions API, если поддерживается
    if (document.startViewTransition) {
      document.startViewTransition(() => {
        applyThemeClass(newUniverse);
      });
    } else {
      applyThemeClass(newUniverse);
    }
  };

  const toggleUniverse = () => {
    const nextUniverse = universe === 'professional' ? 'personal' : 'professional';
    setUniverse(nextUniverse);
  };

  return (
    <ThemeContext.Provider value={{ universe, toggleUniverse, setUniverse }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useUniverse = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useUniverse must be used within a ThemeProvider');
  }
  return context;
};
