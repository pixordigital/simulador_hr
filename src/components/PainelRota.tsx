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
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Rota</h2>
      <CampoInput label="Quilometragem (km)" valor={rota.km} onChange={atualizar('km')} step={1} />
      <CampoInput label="Eixos" valor={rota.eixos} onChange={atualizar('eixos')} step={1} />
      <CampoInput
        label="Pedágio (R$)"
        valor={rota.pedagio}
        onChange={atualizar('pedagio')}
        destacado
        observacao="Lei 10209/2001 — fora da base de cálculo"
      />
    </div>
  );
}
