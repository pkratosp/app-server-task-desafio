import { Prisma, PlanilhaSalva } from "@prisma/client";

const planilhaSalvaDefaultArgs =
  Prisma.validator<Prisma.PlanilhaSalvaDefaultArgs>()({
    include: { relatorio: true },
  });

export type PlanilhaComRelatorio = Prisma.PlanilhaSalvaGetPayload<
  typeof planilhaSalvaDefaultArgs
>;

export interface PlanilhaRepository {
  createPlanilha(
    planilha: Prisma.PlanilhaSalvaCreateInput,
  ): Promise<PlanilhaSalva>;
  buscarPlanilha(id: string): Promise<PlanilhaComRelatorio | null>;
}
