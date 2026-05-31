'use client';

import { useState, useEffect } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface CampoInputProps {
  label: string;
  valor: number;
  onChange: (valor: number) => void;
  step?: number;
  min?: number;
  destacado?: boolean;
  observacao?: string;
  prefixo?: string;
}

export default function CampoInput({
  label,
  valor,
  onChange,
  step = 0.01,
  min = 0,
  destacado = false,
  observacao,
  prefixo,
}: CampoInputProps) {
  const [texto, setTexto] = useState(() => (valor === 0 ? '' : String(valor)));

  useEffect(() => {
    const parsed = parseFloat(texto);
    if (isNaN(parsed) || parsed !== valor) {
      setTexto(valor === 0 ? '' : String(valor));
    }
  }, [valor]);

  function handleChange(raw: string) {
    setTexto(raw);
    const parsed = parseFloat(raw);
    onChange(isNaN(parsed) ? 0 : parsed);
  }

  return (
    <div
      className={cn(
        'space-y-1.5',
        destacado &&
          'p-3 rounded-lg border border-primary/20 bg-primary/[0.03]',
      )}
    >
      <Label className="text-xs font-medium text-muted-foreground tracking-wide uppercase">
        {label}
        {observacao && (
          <span className="ml-1.5 text-[10px] text-muted-foreground/60 font-normal normal-case">
            ({observacao})
          </span>
        )}
      </Label>
      <div className="relative">
        {prefixo && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground pointer-events-none font-mono select-none z-10">
            {prefixo}
          </span>
        )}
        <Input
          type="number"
          value={texto}
          onChange={(e) => handleChange(e.target.value)}
          step={step}
          min={min}
          className={cn(
            'h-9 text-sm [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none',
            prefixo && 'pl-9',
          )}
        />
      </div>
    </div>
  );
}
