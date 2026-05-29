'use client';

import { useState, useEffect } from 'react';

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
  const [texto, setTexto] = useState(() => valor === 0 ? '' : String(valor));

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
    <div className={`space-y-1 ${destacado ? 'p-3.5 rounded-lg border border-hr-orange-500/20 bg-hr-orange-500/[0.03]' : ''}`}>
      <label className="block text-xs font-medium text-slate-500 tracking-wide uppercase">
        {label}
        {observacao && <span className="ml-1.5 text-[10px] text-slate-400 font-normal normal-case">({observacao})</span>}
      </label>
      <div className="relative group">
        {prefixo && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 pointer-events-none font-mono select-none">
            {prefixo}
          </span>
        )}
        <input
          type="number"
          value={texto}
          onChange={(e) => handleChange(e.target.value)}
          step={step}
          min={min}
          className={`w-full py-2.5 rounded-xl bg-white/80 border border-slate-200/80 text-slate-700 placeholder-slate-400
                     shadow-[inset_0_1px_2px_-1px_rgba(0,0,0,0.05)]
                     focus:outline-none focus:border-hr-orange-500/60 focus:shadow-[0_0_0_3px_rgba(244,113,22,0.08),inset_0_1px_2px_-1px_rgba(0,0,0,0.05)]
                     hover:border-slate-300/80 transition-all duration-200
                     [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none
                     [&::-webkit-inner-spin-button]:appearance-none
                     ${prefixo ? 'pl-8' : 'px-3'} pr-3`}
        />
      </div>
    </div>
  );
}
