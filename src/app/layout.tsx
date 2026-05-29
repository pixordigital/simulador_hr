import type { Metadata } from 'next';
import { Abel, Squada_One } from 'next/font/google';
import './globals.css';

const abel = Abel({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-abel',
});

const squada = Squada_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-squada',
});

export const metadata: Metadata = {
  title: 'Simulador de Frete - HR Cargo',
  description: 'Simulador de frete com coeficientes ANTT e gross up de impostos',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${abel.variable} ${squada.variable}`}>
      <body className="min-h-screen font-abel">
        <header className="fixed top-0 inset-x-0 z-50 bg-gradient-to-r from-hr-blue-800 to-hr-blue-900 shadow-lg shadow-hr-blue-900/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center gap-3">
            <div className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-br from-hr-orange-500 to-hr-orange-600 flex items-center justify-center shadow-md shadow-hr-orange-500/30">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-squada text-white text-lg sm:text-xl tracking-[0.08em]">SIMULADOR DE FRETE</span>
              <span className="hidden sm:inline text-white/40 text-xs font-medium tracking-wider">| HR CARGO</span>
            </div>
          </div>
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-hr-orange-500/0 via-hr-orange-500/40 to-hr-orange-500/0" />
        </header>
        <div className="pt-14 sm:pt-16">{children}</div>
      </body>
    </html>
  );
}
