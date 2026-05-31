'use client';

import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle } from 'lucide-react';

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
      className={`rounded-xl border p-4 transition-all duration-300 ${
        emConformidade
          ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200/80 dark:border-emerald-800/50'
          : 'bg-red-50/80 dark:bg-red-950/30 border-red-200/80 dark:border-red-800/50'
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
            emConformidade
              ? 'bg-emerald-100 dark:bg-emerald-900/50'
              : 'bg-red-100 dark:bg-red-900/50'
          }`}
        >
          {emConformidade ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span
              className={`font-squada text-base tracking-wider ${
                emConformidade
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-red-700 dark:text-red-400'
              }`}
            >
              {emConformidade ? 'CONFORME' : 'NÃO CONFORME'}
            </span>
            <Badge
              variant={emConformidade ? 'success' : 'destructive'}
              className="text-[10px] px-1.5 py-0 h-4"
            >
              ANTT
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">
            {emConformidade
              ? 'Preço acima do piso mínimo ANTT'
              : `Preço sem pedágio abaixo do piso ANTT (R$ ${pisoANTT.toFixed(2)})`}
          </p>
        </div>
      </div>
    </div>
  );
}
