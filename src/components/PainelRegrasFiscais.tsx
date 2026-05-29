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
    <div className="group/card bg-white/90 backdrop-blur-xl rounded-2xl shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04),0_4px_16px_-4px_rgba(0,0,0,0.03)] border border-white/80 p-5 space-y-4 transition-all duration-300 hover:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.08),0_2px_8px_-2px_rgba(0,0,0,0.04)] hover:-translate-y-0.5">
      <div className="flex items-center gap-3 pb-2.5 border-b border-slate-100/80">
        <div className="w-1 h-5 rounded-full bg-gradient-to-b from-hr-orange-500 to-hr-orange-400 shadow-[0_0_6px_-1px_rgba(244,113,22,0.3)]" />
        <h2 className="font-squada text-base text-hr-orange-500 tracking-[0.12em]">REGRAS FISCAIS</h2>
      </div>
      <div className="border-b border-slate-100/80 pb-4 space-y-3">
        <h3 className="text-[11px] font-semibold text-slate-400 uppercase tracking-[0.12em]">Coeficientes ANTT</h3>
        <CampoInput label="CCD" valor={regras.ccd} onChange={atualizar('ccd')} prefixo="R$" />
        <CampoInput label="CC" valor={regras.cc} onChange={atualizar('cc')} prefixo="R$" />
      </div>
      <div className="border-b border-slate-100/80 pb-4 space-y-3">
        <h3 className="text-[11px] font-semibold text-slate-400 uppercase tracking-[0.12em]">Alíquotas</h3>
        <CampoInput label="ICMS" valor={regras.icms} onChange={atualizar('icms')} step={0.1} prefixo="%" />
        <CampoInput label="CBS" valor={regras.cbs} onChange={atualizar('cbs')} step={0.1} prefixo="%" />
        <CampoInput label="IBS" valor={regras.ibs} onChange={atualizar('ibs')} step={0.1} prefixo="%" />
      </div>
      <CampoInput label="Margem de Lucro" valor={regras.margemLucro} onChange={atualizar('margemLucro')} step={0.1} prefixo="%" />
    </div>
  );
}
