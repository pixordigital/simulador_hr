'use client';

import type { RegrasFiscais } from '@/types';
import CampoInput from './CampoInput';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Receipt } from 'lucide-react';

interface PainelRegrasFiscaisProps {
  regras: RegrasFiscais;
  onChange: (regras: RegrasFiscais) => void;
}

export default function PainelRegrasFiscais({ regras, onChange }: PainelRegrasFiscaisProps) {
  const atualizar = (campo: keyof RegrasFiscais) => (valor: number) => {
    onChange({ ...regras, [campo]: valor });
  };

  return (
    <Card className="group transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
      <CardHeader className="pb-3 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-1 h-5 rounded-full bg-gradient-to-b from-hr-orange-500 to-hr-orange-400 shadow-[0_0_6px_-1px_rgba(244,113,22,0.3)]" />
          <Receipt className="h-4 w-4 text-hr-orange-500" />
          <CardTitle className="font-squada text-base text-hr-orange-500 tracking-[0.12em]">
            REGRAS FISCAIS
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-5 space-y-3">
        <div className="space-y-3 pb-4 border-b border-border/50">
          <h3 className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.12em]">
            Coeficientes ANTT
          </h3>
          <CampoInput label="CCD" valor={regras.ccd} onChange={atualizar('ccd')} prefixo="R$" />
          <CampoInput label="CC" valor={regras.cc} onChange={atualizar('cc')} prefixo="R$" />
        </div>
        <div className="space-y-3 pb-4 border-b border-border/50">
          <h3 className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.12em]">
            Alíquotas
          </h3>
          <CampoInput label="ICMS" valor={regras.icms} onChange={atualizar('icms')} step={0.1} prefixo="%" />
          <CampoInput label="CBS" valor={regras.cbs} onChange={atualizar('cbs')} step={0.1} prefixo="%" />
          <CampoInput label="IBS" valor={regras.ibs} onChange={atualizar('ibs')} step={0.1} prefixo="%" />
        </div>
        <CampoInput
          label="Margem de Lucro"
          valor={regras.margemLucro}
          onChange={atualizar('margemLucro')}
          step={0.1}
          prefixo="%"
        />
      </CardContent>
    </Card>
  );
}
