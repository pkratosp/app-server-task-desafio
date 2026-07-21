import { PlanilhaSalva, Prisma } from "@prisma/client";
import {
  PlanilhaComRelatorio,
  PlanilhaRepository,
} from "../planilha-repository";
import { prisma } from "src/lib/prisma";

export class PrismaPlanilhaRepository implements PlanilhaRepository {
  async createPlanilha(
    planilha: Prisma.PlanilhaSalvaCreateInput,
  ): Promise<PlanilhaSalva> {
    const _planilha = await prisma.planilhaSalva.create({
      data: planilha,
    });
    return _planilha;
  }

  async buscarPlanilha(id: string): Promise<PlanilhaComRelatorio | null> {
    return prisma.planilhaSalva.findUnique({
      where: {
        id,
      },
      include: {
        relatorio: {},
      },
    });
  }
}
