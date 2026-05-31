import type { Metadata } from 'next';
import { Abel, Squada_One } from 'next/font/google';
import './globals.css';
import ThemeProvider from '@/components/ThemeProvider';
import ThemeToggle from '@/components/ThemeToggle';
import { Coins } from 'lucide-react';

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
    <html lang="pt-BR" className={`${abel.variable} ${squada.variable}`} suppressHydrationWarning>
      <body className="min-h-screen font-abel">
        <ThemeProvider>
          <header className="fixed top-0 inset-x-0 z-50 bg-gradient-to-r from-hr-blue-800 to-hr-blue-900 shadow-lg shadow-hr-blue-900/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-br from-hr-orange-500 to-hr-orange-600 flex items-center justify-center shadow-md shadow-hr-orange-500/30">
                  <Coins className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-squada text-white text-lg sm:text-xl tracking-[0.08em]">SIMULADOR DE FRETE</span>
                  <span className="hidden sm:inline text-white/40 text-xs font-medium tracking-wider">| HR CARGO</span>
                </div>
              </div>
              <ThemeToggle />
            </div>
            <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-hr-orange-500/0 via-hr-orange-500/40 to-hr-orange-500/0" />
          </header>
          <div className="pt-14 sm:pt-16">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
