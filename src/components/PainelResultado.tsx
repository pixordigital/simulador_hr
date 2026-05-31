'use client';

import type { Resultados } from '@/types';
import { formatarMoeda } from '@/utils/formatadores';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BarChart3, ArrowRight } from 'lucide-react';

interface PainelResultadoProps {
  resultados: Resultados;
}

function CardResultado({
  label,
  valor,
  destaque = false,
  barra,
}: {
  label: string;
  valor: string;
  destaque?: boolean;
  barra?: number;
}) {
  return (
    <div className="group/row space-y-1.5 transition-all duration-200">
      <div className="flex justify-between items-center">
        <span
          className={`${destaque ? 'text-sm' : 'text-xs tracking-wide'} text-muted-foreground`}
        >
          {label}
        </span>
        <span
          className={`font-mono tabular-nums transition-all duration-200 ${
            destaque
              ? 'text-base font-bold text-hr-orange-500'
              : 'text-sm font-semibold text-foreground'
          }`}
        >
          {valor}
        </span>
      </div>
      {barra !== undefined && (
        <Progress value={Math.min(barra, 100)} className="h-1.5" />
      )}
    </div>
  );
}

export default function PainelResultado({ resultados }: PainelResultadoProps) {
  const maxValor = Math.max(
    resultados.custoOperacional,
    resultados.pisoANTT,
    resultados.precoSemPedagio,
    resultados.precoFinal,
    1,
  );

  const calcBarra = (v: number) => (v / maxValor) * 100;

  return (
    <Card className="group transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
      <CardHeader className="pb-3 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-1 h-5 rounded-full bg-gradient-to-b from-hr-orange-500 to-hr-orange-400 shadow-[0_0_6px_-1px_rgba(244,113,22,0.3)]" />
          <BarChart3 className="h-4 w-4 text-hr-orange-500" />
          <CardTitle className="font-squada text-base text-hr-orange-500 tracking-[0.12em]">
            RESULTADOS
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-5 space-y-2">
        <div className="space-y-4">
          <CardResultado
            label="Custo Operacional"
            valor={formatarMoeda(resultados.custoOperacional)}
            barra={calcBarra(resultados.custoOperacional)}
          />
          <CardResultado
            label="Piso ANTT"
            valor={formatarMoeda(resultados.pisoANTT)}
            barra={calcBarra(resultados.pisoANTT)}
          />
          <CardResultado
            label="Margem Aplicada"
            valor={formatarMoeda(resultados.margemAplicada)}
            barra={calcBarra(resultados.margemAplicada)}
          />
          <CardResultado
            label="Impostos (ICMS + CBS + IBS)"
            valor={formatarMoeda(resultados.impostos)}
            barra={calcBarra(resultados.impostos)}
          />
        </div>

        <div className="border-t border-border/50 pt-4 mt-4 space-y-4">
          <CardResultado
            label="Preço sem Pedágio"
            valor={formatarMoeda(resultados.precoSemPedagio)}
            destaque
            barra={calcBarra(resultados.precoSemPedagio)}
          />
          <CardResultado
            label="Pedágio (Lei 10209/2001)"
            valor={formatarMoeda(resultados.precoFinal - resultados.precoSemPedagio)}
            barra={calcBarra(resultados.precoFinal - resultados.precoSemPedagio)}
          />
          <div className="pt-3 mt-3 border-t border-primary/15">
            <CardResultado
              label="Preço Final"
              valor={formatarMoeda(resultados.precoFinal)}
              destaque
              barra={100}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
