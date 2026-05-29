'use client';

import { useSimulador } from '@/hooks/useSimulador';
import { useTema } from '@/components/ThemeProvider';
import PainelCustos from '@/components/PainelCustos';
import PainelRota from '@/components/PainelRota';
import PainelRegrasFiscais from '@/components/PainelRegrasFiscais';
import PainelResultado from '@/components/PainelResultado';
import SeloConformidade from '@/components/SeloConformidade';

export default function Home() {
  const { custos, setCustos, rota, setRota, regras, setRegras, resultados } = useSimulador();
  const { tema, alternarTema } = useTema();

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Simulador de Frete</h1>
          <p className="text-sm text-slate-500 mt-1">
            Cálculo de frete com coeficientes ANTT e gross up de impostos
          </p>
        </div>
        <button
          onClick={alternarTema}
          className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 
                     hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors text-sm font-medium"
          aria-label="Alternar tema"
        >
          {tema === 'dark' ? '☀️ Claro' : '🌙 Escuro'}
        </button>
      </header>

      <SeloConformidade
        emConformidade={resultados.emConformidade}
        precoSemPedagio={resultados.precoSemPedagio}
        pisoANTT={resultados.pisoANTT}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <PainelCustos custos={custos} onChange={setCustos} />
          <PainelRota rota={rota} onChange={setRota} />
          <PainelRegrasFiscais regras={regras} onChange={setRegras} />
        </div>
        <div className="space-y-6">
          <PainelResultado resultados={resultados} />
        </div>
      </div>
    </main>
  );
}
