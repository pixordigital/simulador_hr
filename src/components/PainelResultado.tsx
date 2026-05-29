'use client';

import type { Resultados } from '@/types';
import { formatarMoeda } from '@/utils/formatadores';

interface PainelResultadoProps {
  resultados: Resultados;
}

function CardResultado({
  label,
  valor,
  destaque = false,
}: {
  label: string;
  valor: string;
  destaque?: boolean;
}) {
  return (
    <div className={`flex justify-between items-center py-3 ${destaque ? 'text-lg' : 'text-sm'}`}>
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
      <span className={`font-mono font-semibold ${destaque ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-slate-100'}`}>
        {valor}
      </span>
    </div>
  );
}

export default function PainelResultado({ resultados }: PainelResultadoProps) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-2">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">Resultados</h2>

      <div className="space-y-1">
        <CardResultado label="Custo Operacional" valor={formatarMoeda(resultados.custoOperacional)} />
        <CardResultado label="Piso ANTT" valor={formatarMoeda(resultados.pisoANTT)} />
        <CardResultado label="Margem Aplicada" valor={formatarMoeda(resultados.margemAplicada)} />
        <CardResultado label="Impostos (ICMS + CBS + IBS)" valor={formatarMoeda(resultados.impostos)} />
      </div>

      <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">
        <CardResultado label="Preço sem Pedágio" valor={formatarMoeda(resultados.precoSemPedagio)} destaque />
        <CardResultado
          label="Pedágio (Lei 10209/2001)"
          valor={formatarMoeda(resultados.precoFinal - resultados.precoSemPedagio)}
        />
        <div className="border-t border-blue-500/30 dark:border-blue-500/30 pt-3 mt-2">
          <CardResultado label="Preço Final" valor={formatarMoeda(resultados.precoFinal)} destaque />
        </div>
      </div>
    </div>
  );
}
