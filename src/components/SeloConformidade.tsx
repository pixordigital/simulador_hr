'use client';

interface SeloConformidadeProps {
  emConformidade: boolean;
  precoSemPedagio: number;
  pisoANTT: number;
}

export default function SeloConformidade({
  emConformidade,
  precoSemPedagio,
  pisoANTT,
}: SeloConformidadeProps) {
  return (
    <div
      className={`rounded-2xl p-4 border backdrop-blur-xl transition-all duration-300 ${
        emConformidade
          ? 'bg-emerald-50/80 border-emerald-200/80 shadow-[0_2px_8px_-2px_rgba(16,185,129,0.08)]'
          : 'bg-red-50/80 border-red-200/80 shadow-[0_2px_8px_-2px_rgba(239,68,68,0.08)]'
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
            emConformidade
              ? 'bg-emerald-100/80 shadow-[0_0_12px_-4px_rgba(16,185,129,0.3)]'
              : 'bg-red-100/80 shadow-[0_0_12px_-4px_rgba(239,68,68,0.3)]'
          }`}
        >
          {emConformidade ? (
            <svg className="w-5 h-5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-red-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
        </div>
        <div>
          <div className={`text-base font-bold font-squada tracking-wider ${emConformidade ? 'text-emerald-700' : 'text-red-700'}`}>
            {emConformidade ? 'CONFORME' : 'NÃO CONFORME'}
          </div>
          <div className="text-sm text-slate-500 mt-0.5">
            {emConformidade
              ? 'Preço acima do piso mínimo ANTT'
              : `Preço sem pedágio abaixo do piso ANTT (R$ ${pisoANTT.toFixed(2)})`}
          </div>
        </div>
      </div>
    </div>
  );
}
