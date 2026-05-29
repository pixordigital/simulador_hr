'use client';

interface CampoInputProps {
  label: string;
  valor: number;
  onChange: (valor: number) => void;
  step?: number;
  min?: number;
  destacado?: boolean;
  observacao?: string;
}

export default function CampoInput({
  label,
  valor,
  onChange,
  step = 0.01,
  min = 0,
  destacado = false,
  observacao,
}: CampoInputProps) {
  return (
    <div
      className={`space-y-1 ${
        destacado
          ? 'p-4 rounded-lg border border-yellow-500/30 bg-yellow-500/5'
          : ''
      }`}
    >
      <label className="block text-sm text-slate-600 dark:text-slate-300">
        {label}
        {observacao && <span className="ml-2 text-xs text-slate-400 dark:text-slate-500">({observacao})</span>}
      </label>
      <input
        type="number"
        value={valor}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        step={step}
        min={min}
        className="w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 
                   focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 
                   transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none 
                   [&::-webkit-inner-spin-button]:appearance-none"
      />
    </div>
  );
}
