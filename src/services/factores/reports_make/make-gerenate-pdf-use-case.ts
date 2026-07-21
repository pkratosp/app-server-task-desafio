import { PrismaPlanilhaRepository } from "src/repositories/prisma/prisma-planilha-repository";
import { GeneratePdf } from "src/services/relatorios_use_case/generate-pdf";

export async function makeGeneratePdfUseCase() {
  const prismaPlanilha = new PrismaPlanilhaRepository();

  const execute = new GeneratePdf(prismaPlanilha);

  return execute;
}
