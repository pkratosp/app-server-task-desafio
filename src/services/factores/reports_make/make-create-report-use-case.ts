import { PrimsaRelatorioRepository } from "src/repositories/prisma/prisma-relatorio-repository";
import { CreateRelatorioUseCase } from "src/services/relatorios_use_case/create-relatorio-use-case";

export async function makeCreateReportUseCase() {
  const prisma = new PrimsaRelatorioRepository();
  const execute = new CreateRelatorioUseCase(prisma);

  return execute;
}
