'use client';

import { useSimulador } from '@/hooks/useSimulador';
import PainelCustos from '@/components/PainelCustos';
import PainelRota from '@/components/PainelRota';
import PainelRegrasFiscais from '@/components/PainelRegrasFiscais';
import PainelResultado from '@/components/PainelResultado';
import SeloConformidade from '@/components/SeloConformidade';

export default function Home() {
  const { custos, setCustos, rota, setRota, regras, setRegras, resultados } = useSimulador();

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-transparent to-hr-orange-500/[0.02] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="backdrop-blur-sm">
            <h1 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
              Simulador de Frete
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Cálculo de frete com coeficientes ANTT e gross up de impostos
            </p>
          </div>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <SeloConformidade
            emConformidade={resultados.emConformidade}
            precoSemPedagio={resultados.precoSemPedagio}
            pisoANTT={resultados.pisoANTT}
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <div className="space-y-5">
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              <PainelCustos custos={custos} onChange={setCustos} />
            </div>
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
              <PainelRota rota={rota} onChange={setRota} />
            </div>
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <PainelRegrasFiscais regras={regras} onChange={setRegras} />
            </div>
          </div>
          <div className="space-y-5">
            <div className="xl:sticky xl:top-24">
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
                <PainelResultado resultados={resultados} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
