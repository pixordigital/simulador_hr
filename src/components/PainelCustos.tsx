'use client';

import type { Custos } from '@/types';
import CampoInput from './CampoInput';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Fuel } from 'lucide-react';

interface PainelCustosProps {
  custos: Custos;
  onChange: (custos: Custos) => void;
}

export default function PainelCustos({ custos, onChange }: PainelCustosProps) {
  const atualizar = (campo: keyof Custos) => (valor: number) => {
    onChange({ ...custos, [campo]: valor });
  };

  return (
    <Card className="group transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
      <CardHeader className="pb-3 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-1 h-5 rounded-full bg-gradient-to-b from-hr-orange-500 to-hr-orange-400 shadow-[0_0_6px_-1px_rgba(244,113,22,0.3)]" />
          <Fuel className="h-4 w-4 text-hr-orange-500" />
          <CardTitle className="font-squada text-base text-hr-orange-500 tracking-[0.12em]">
            CUSTOS
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-5 space-y-3">
        <CampoInput label="Combustível" valor={custos.combustivelKm} onChange={atualizar('combustivelKm')} prefixo="R$" />
        <CampoInput label="Motorista" valor={custos.motorista} onChange={atualizar('motorista')} prefixo="R$" />
        <CampoInput label="Seguro" valor={custos.seguro} onChange={atualizar('seguro')} step={0.1} prefixo="%" />
        <CampoInput label="Overhead" valor={custos.overhead} onChange={atualizar('overhead')} prefixo="R$" />
        <CampoInput label="Outros" valor={custos.outros} onChange={atualizar('outros')} prefixo="R$" />
      </CardContent>
    </Card>
  );
}
