'use client';

import { useState, useMemo } from 'react';
import type { Custos, Rota, RegrasFiscais, Resultados } from '@/types';
import { calcularResultados } from '@/utils/calculos';

const CUSTOS_INICIAIS: Custos = {
  combustivelKm: 5.5,
  motorista: 800,
  seguro: 3,
  overhead: 400,
  outros: 200,
};

const ROTA_INICIAL: Rota = {
  km: 1000,
  eixos: 3,
  pedagio: 450,
};

const REGRAS_INICIAIS: RegrasFiscais = {
  ccd: 1.2,
  cc: 150,
  icms: 12,
  cbs: 9.65,
  ibs: 8.5,
  margemLucro: 15,
};

export function useSimulador() {
  const [custos, setCustos] = useState<Custos>(CUSTOS_INICIAIS);
  const [rota, setRota] = useState<Rota>(ROTA_INICIAL);
  const [regras, setRegras] = useState<RegrasFiscais>(REGRAS_INICIAIS);

  const resultados = useMemo<Resultados>(
    () => calcularResultados(custos, rota, regras),
    [custos, rota, regras],
  );

  return { custos, setCustos, rota, setRota, regras, setRegras, resultados };
}
