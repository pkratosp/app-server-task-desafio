import { Prisma, Relatorio } from "@prisma/client";
import { RelatorioRepository } from "../relatorio-repository";
import { prisma } from "src/lib/prisma";

export class PrimsaRelatorioRepository implements RelatorioRepository {
  async createRelatorio(
    relatorio: Prisma.RelatorioCreateInput,
  ): Promise<Relatorio> {
    const _relatorio = await prisma.relatorio.create({
      data: relatorio,
    });
    return _relatorio;
  }
}
