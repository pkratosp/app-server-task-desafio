import { RelatorioRepository } from "src/repositories/relatorio-repository";

type CreateRelatorioUseCaseType = {
  banco: string;
  classificacao: string;
  data: Date;
  descricao: string;
  valor: string;
  tipo: string;
  planilhaId: string;
};

export class CreateRelatorioUseCase {
  constructor(private readonly relatorioRepository: RelatorioRepository) {}
  async execute(body: CreateRelatorioUseCaseType) {
    await this.relatorioRepository.createRelatorio({
      banco: body.banco,
      classificacao: body.classificacao,
      data: body.data,
      descricao: body.descricao,
      valor: body.valor,
      PlanilhaSalva: {
        connect: {
          id: body.planilhaId,
        },
      },
    });
  }
}
