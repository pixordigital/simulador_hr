'use client';

import { useTema } from './ThemeProvider';
import { Button } from '@/components/ui/button';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { tema, alternarTema } = useTema();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={alternarTema}
      className="text-white/70 hover:text-white hover:bg-white/10 rounded-lg"
      aria-label="Alternar tema"
    >
      {tema === 'dark' ? (
        <Sun className="h-4 w-4 transition-all duration-300" />
      ) : (
        <Moon className="h-4 w-4 transition-all duration-300" />
      )}
    </Button>
  );
}
