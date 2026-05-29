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
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Custos</h2>
      <CampoInput label="Combustível (R$/km)" valor={custos.combustivelKm} onChange={atualizar('combustivelKm')} />
      <CampoInput label="Motorista (R$)" valor={custos.motorista} onChange={atualizar('motorista')} />
      <CampoInput label="Seguro (%)" valor={custos.seguro} onChange={atualizar('seguro')} step={0.1} />
      <CampoInput label="Overhead (R$)" valor={custos.overhead} onChange={atualizar('overhead')} />
      <CampoInput label="Outros (R$)" valor={custos.outros} onChange={atualizar('outros')} />
    </div>
  );
}
