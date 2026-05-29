'use client';

import type { Custos } from '@/types';
import CampoInput from './CampoInput';

interface PainelCustosProps {
  custos: Custos;
  onChange: (custos: Custos) => void;
}

export default function PainelCustos({ custos, onChange }: PainelCustosProps) {
  const atualizar = (campo: keyof Custos) => (valor: number) => {
    onChange({ ...custos, [campo]: valor });
  };

  return (
    <div className="group/card bg-white/90 backdrop-blur-xl rounded-2xl shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04),0_4px_16px_-4px_rgba(0,0,0,0.03)] border border-white/80 p-5 space-y-4 transition-all duration-300 hover:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.08),0_2px_8px_-2px_rgba(0,0,0,0.04)] hover:-translate-y-0.5">
      <div className="flex items-center gap-3 pb-2.5 border-b border-slate-100/80">
        <div className="w-1 h-5 rounded-full bg-gradient-to-b from-hr-orange-500 to-hr-orange-400 shadow-[0_0_6px_-1px_rgba(244,113,22,0.3)]" />
        <h2 className="font-squada text-base text-hr-orange-500 tracking-[0.12em]">CUSTOS</h2>
      </div>
      <div className="space-y-3">
        <CampoInput label="Combustível" valor={custos.combustivelKm} onChange={atualizar('combustivelKm')} prefixo="R$" />
        <CampoInput label="Motorista" valor={custos.motorista} onChange={atualizar('motorista')} prefixo="R$" />
        <CampoInput label="Seguro" valor={custos.seguro} onChange={atualizar('seguro')} step={0.1} prefixo="%" />
        <CampoInput label="Overhead" valor={custos.overhead} onChange={atualizar('overhead')} prefixo="R$" />
        <CampoInput label="Outros" valor={custos.outros} onChange={atualizar('outros')} prefixo="R$" />
      </div>
    </div>
  );
}
