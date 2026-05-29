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
      className={`rounded-xl p-6 border text-center ${
        emConformidade
          ? 'bg-green-500/10 border-green-500/30 text-green-600 dark:text-green-400'
          : 'bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400'
      }`}
    >
      <div className="text-2xl font-bold mb-1">
        {emConformidade ? 'Conforme' : 'Não Conforme'}
      </div>
      <div className="text-sm opacity-80">
        {emConformidade
          ? 'Preço acima do piso ANTT'
          : `Preço sem pedágio (R$ ${precoSemPedagio.toFixed(2)}) abaixo do piso ANTT (R$ ${pisoANTT.toFixed(2)})`}
      </div>
    </div>
  );
}
