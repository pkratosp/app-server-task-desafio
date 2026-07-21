// helpers/agrupar-por-banco.ts
import { Relatorio } from "@prisma/client";

export type BancoAgrupado = {
  banco: string;
  cor: string;
  itens: Relatorio[];
  total: number;
};

const CORES_BANCO: Record<string, string> = {
  Safra: "#0d1b4c",
  Itaú: "#ec7000",
  // fallback pra bancos não mapeados
};

const CORES_PADRAO = ["#2c3e50", "#8e44ad", "#16a085", "#c0392b"];

export function agruparPorBanco(relatorios: Relatorio[]): BancoAgrupado[] {
  const mapa = new Map<string, Relatorio[]>();

  for (const r of relatorios) {
    const lista = mapa.get(r.banco) ?? [];
    lista.push(r);
    mapa.set(r.banco, lista);
  }

  return Array.from(mapa.entries()).map(([banco, itens], index) => ({
    banco,
    cor: CORES_BANCO[banco] ?? CORES_PADRAO[index % CORES_PADRAO.length],
    itens,
    total: itens.reduce((acc, item) => acc + Number(item.valor), 0),
  }));
}
