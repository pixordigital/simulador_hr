'use client';

import type { RegrasFiscais } from '@/types';
import CampoInput from './CampoInput';

interface PainelRegrasFiscaisProps {
  regras: RegrasFiscais;
  onChange: (regras: RegrasFiscais) => void;
}

export default function PainelRegrasFiscais({ regras, onChange }: PainelRegrasFiscaisProps) {
  const atualizar = (campo: keyof RegrasFiscais) => (valor: number) => {
    onChange({ ...regras, [campo]: valor });
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Regras Fiscais</h2>
      <div className="border-b border-slate-200 dark:border-slate-700 pb-4 space-y-4">
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">Coeficientes ANTT</h3>
        <CampoInput label="CCD (R$/km)" valor={regras.ccd} onChange={atualizar('ccd')} />
        <CampoInput label="CC (R$)" valor={regras.cc} onChange={atualizar('cc')} />
      </div>
      <div className="border-b border-slate-200 dark:border-slate-700 pb-4 space-y-4">
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">Alíquotas</h3>
        <CampoInput label="ICMS (%)" valor={regras.icms} onChange={atualizar('icms')} step={0.1} />
        <CampoInput label="CBS (%)" valor={regras.cbs} onChange={atualizar('cbs')} step={0.1} />
        <CampoInput label="IBS (%)" valor={regras.ibs} onChange={atualizar('ibs')} step={0.1} />
      </div>
      <CampoInput label="Margem de Lucro (%)" valor={regras.margemLucro} onChange={atualizar('margemLucro')} step={0.1} />
    </div>
  );
}
