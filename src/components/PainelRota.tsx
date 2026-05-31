'use client';

import type { Rota } from '@/types';
import CampoInput from './CampoInput';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';

interface PainelRotaProps {
  rota: Rota;
  onChange: (rota: Rota) => void;
}

export default function PainelRota({ rota, onChange }: PainelRotaProps) {
  const atualizar = (campo: keyof Rota) => (valor: number) => {
    onChange({ ...rota, [campo]: valor });
  };

  return (
    <Card className="group transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
      <CardHeader className="pb-3 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-1 h-5 rounded-full bg-gradient-to-b from-hr-orange-500 to-hr-orange-400 shadow-[0_0_6px_-1px_rgba(244,113,22,0.3)]" />
          <MapPin className="h-4 w-4 text-hr-orange-500" />
          <CardTitle className="font-squada text-base text-hr-orange-500 tracking-[0.12em]">
            ROTA
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-5 space-y-3">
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
      </CardContent>
    </Card>
  );
}
