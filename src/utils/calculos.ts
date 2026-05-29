import type { Custos, Rota, RegrasFiscais, Resultados } from '@/types';

export function calcularCustoOperacional(custos: Custos, rota: Rota): number {
  const custoBase = rota.km * custos.combustivelKm + custos.motorista + custos.overhead + custos.outros;
  return custoBase + custoBase * (custos.seguro / 100);
}

export function calcularPisoANTT(rota: Rota, regras: RegrasFiscais): number {
  return rota.km * regras.ccd + regras.cc;
}

export function calcularResultados(custos: Custos, rota: Rota, regras: RegrasFiscais): Resultados {
  const custoOperacional = calcularCustoOperacional(custos, rota);
  const pisoANTT = calcularPisoANTT(rota, regras);

  const margemAplicada = custoOperacional * (regras.margemLucro / 100);
  const subtotal = custoOperacional + margemAplicada;

  const aliquotaTotal = regras.icms + regras.cbs + regras.ibs;
  const precoSemPedagio = aliquotaTotal >= 100 ? 0 : subtotal / (1 - aliquotaTotal / 100);
  const impostos = precoSemPedagio - subtotal;
  const precoFinal = precoSemPedagio + rota.pedagio;

  return {
    custoOperacional,
    pisoANTT,
    precoSemPedagio,
    precoFinal,
    impostos,
    margemAplicada,
    emConformidade: precoSemPedagio >= pisoANTT,
  };
}
