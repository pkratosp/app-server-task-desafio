import { Relatorio as RelatorioType, Prisma } from "@prisma/client";
export interface RelatorioRepository {
  createRelatorio(
    relatorio: Prisma.RelatorioCreateInput,
  ): Promise<RelatorioType>;
  
}
