import { PlanilhaRepository } from "src/repositories/planilha-repository";

type CreatePlanilhaUseCaseType = {
  urlArquivo: string;
};

export class CreatePlanilhaUseCase {
  constructor(private readonly planilhaRepository: PlanilhaRepository) {}
  async execute(body: CreatePlanilhaUseCaseType) {
    return await this.planilhaRepository.createPlanilha(body);
  }
}
