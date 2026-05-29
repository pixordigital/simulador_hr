'use client';

import type { Rota } from '@/types';
import CampoInput from './CampoInput';

interface PainelRotaProps {
  rota: Rota;
  onChange: (rota: Rota) => void;
}

export default function PainelRota({ rota, onChange }: PainelRotaProps) {
  const atualizar = (campo: keyof Rota) => (valor: number) => {
    onChange({ ...rota, [campo]: valor });
  };

  return (
    <div className="group/card bg-white/90 backdrop-blur-xl rounded-2xl shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04),0_4px_16px_-4px_rgba(0,0,0,0.03)] border border-white/80 p-5 space-y-4 transition-all duration-300 hover:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.08),0_2px_8px_-2px_rgba(0,0,0,0.04)] hover:-translate-y-0.5">
      <div className="flex items-center gap-3 pb-2.5 border-b border-slate-100/80">
        <div className="w-1 h-5 rounded-full bg-gradient-to-b from-hr-orange-500 to-hr-orange-400 shadow-[0_0_6px_-1px_rgba(244,113,22,0.3)]" />
        <h2 className="font-squada text-base text-hr-orange-500 tracking-[0.12em]">ROTA</h2>
      </div>
      <div className="space-y-3">
        <CampoInput label="Quilometragem" valor={rota.km} onChange={atualizar('km')} step={1} prefixo="km" />
        <CampoInput label="Eixos" valor={rota.eixos} onChange={atualizar('eixos')} step={1} />
        <CampoInput
          label="Pedágio"
          valor={rota.pedagio}
          onChange={atualizar('pedagio')}
          prefixo="R$"
          destacado
          observacao="Lei 10209/2001"
        />
      </div>
    </div>
  );
}
