export interface Custos {
  combustivelKm: number;
  motorista: number;
  seguro: number;
  overhead: number;
  outros: number;
}

export interface Rota {
  km: number;
  eixos: number;
  pedagio: number;
}

export interface RegrasFiscais {
  ccd: number;
  cc: number;
  icms: number;
  cbs: number;
  ibs: number;
  margemLucro: number;
}

export interface Resultados {
  custoOperacional: number;
  pisoANTT: number;
  precoSemPedagio: number;
  precoFinal: number;
  impostos: number;
  margemAplicada: number;
  emConformidade: boolean;
}
