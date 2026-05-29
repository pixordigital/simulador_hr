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
        <span className={`${destaque ? 'text-sm' : 'text-xs tracking-wide'} text-slate-500`}>{label}</span>
        <span className={`font-mono tabular-nums transition-all duration-200 ${destaque ? 'text-base font-bold text-hr-orange-600' : 'text-sm font-semibold text-slate-800'}`}>
          {valor}
        </span>
      </div>
      {barra !== undefined && (
        <div className="h-1.5 rounded-full bg-slate-100/80 overflow-hidden shadow-[inset_0_1px_1px_-0.5px_rgba(0,0,0,0.05)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-hr-orange-400 via-hr-orange-500 to-hr-orange-400 bg-[length:200%_100%] transition-all duration-700 group-hover/row:animate-[shimmer_1.5s_ease-in-out_infinite]"
            style={{ width: `${Math.min(barra, 100)}%` }}
          />
        </div>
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
    <div className="group/card bg-white/90 backdrop-blur-xl rounded-2xl shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04),0_4px_16px_-4px_rgba(0,0,0,0.03)] border border-white/80 p-5 space-y-2 transition-all duration-300 hover:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.08),0_2px_8px_-2px_rgba(0,0,0,0.04)] hover:-translate-y-0.5">
      <div className="flex items-center gap-3 pb-2.5 border-b border-slate-100/80 mb-4">
        <div className="w-1 h-5 rounded-full bg-gradient-to-b from-hr-orange-500 to-hr-orange-400 shadow-[0_0_6px_-1px_rgba(244,113,22,0.3)]" />
        <h2 className="font-squada text-base text-hr-orange-500 tracking-[0.12em]">RESULTADOS</h2>
      </div>

      <div className="space-y-4">
        <CardResultado label="Custo Operacional" valor={formatarMoeda(resultados.custoOperacional)} barra={calcBarra(resultados.custoOperacional)} />
        <CardResultado label="Piso ANTT" valor={formatarMoeda(resultados.pisoANTT)} barra={calcBarra(resultados.pisoANTT)} />
        <CardResultado label="Margem Aplicada" valor={formatarMoeda(resultados.margemAplicada)} barra={calcBarra(resultados.margemAplicada)} />
        <CardResultado label="Impostos (ICMS + CBS + IBS)" valor={formatarMoeda(resultados.impostos)} barra={calcBarra(resultados.impostos)} />
      </div>

      <div className="border-t border-slate-100/80 pt-4 mt-4 space-y-4">
        <CardResultado label="Preço sem Pedágio" valor={formatarMoeda(resultados.precoSemPedagio)} destaque barra={calcBarra(resultados.precoSemPedagio)} />
        <CardResultado
          label="Pedágio (Lei 10209/2001)"
          valor={formatarMoeda(resultados.precoFinal - resultados.precoSemPedagio)}
          barra={calcBarra(resultados.precoFinal - resultados.precoSemPedagio)}
        />
        <div className="pt-3 mt-3 border-t border-hr-orange-500/15">
          <CardResultado label="Preço Final" valor={formatarMoeda(resultados.precoFinal)} destaque barra={100} />
        </div>
      </div>
    </div>
  );
}
