import { PrismaPlanilhaRepository } from "src/repositories/prisma/prisma-planilha-repository";
import { PrimsaRelatorioRepository } from "src/repositories/prisma/prisma-relatorio-repository";
import { CreatePlanilhaUseCase } from "src/services/relatorios_use_case/create-planilha-use-case";
import { CreateRelatorioUseCase } from "src/services/relatorios_use_case/create-relatorio-use-case";
import { ImportFIleCSVReportUseCase } from "src/services/relatorios_use_case/import-file-csv-report-use-case";

export async function makeImportFileCSVReportUseCase() {
  const prismaRelatorio = new PrimsaRelatorioRepository();
  const prismaPlanilha = new PrismaPlanilhaRepository();
  const createRelatorioUseCase = new CreateRelatorioUseCase(prismaRelatorio);
  const createPlanilhaUseCase = new CreatePlanilhaUseCase(prismaPlanilha);

  const execute = new ImportFIleCSVReportUseCase(
    createRelatorioUseCase,
    createPlanilhaUseCase,
  );

  return execute;
}
