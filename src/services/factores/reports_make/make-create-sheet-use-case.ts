import { PrismaPlanilhaRepository } from "src/repositories/prisma/prisma-planilha-repository";
import { CreatePlanilhaUseCase } from "src/services/relatorios_use_case/create-planilha-use-case";

export async function makeCreateSheetUsecase() {
  const prisma = new PrismaPlanilhaRepository();
  const execute = new CreatePlanilhaUseCase(prisma);

  return execute;
}
