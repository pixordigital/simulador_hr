'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type Tema = 'dark' | 'light';

interface ThemeContextType {
  tema: Tema;
  alternarTema: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  tema: 'dark',
  alternarTema: () => {},
});

export function useTema() {
  return useContext(ThemeContext);
}

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [tema, setTema] = useState<Tema>('dark');

  useEffect(() => {
    const salvo = localStorage.getItem('tema') as Tema | null;
    if (salvo) {
      setTema(salvo);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'dark');
    localStorage.setItem('tema', tema);
  }, [tema]);

  const alternarTema = () => {
    setTema((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ tema, alternarTema }}>
      {children}
    </ThemeContext.Provider>
  );
}
