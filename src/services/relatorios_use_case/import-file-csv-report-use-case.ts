import fs from "node:fs";
import { pipeline } from "node:stream";
import util from "node:util";
import { parse } from "csv-parse";

import { MultipartFile } from "@fastify/multipart";
import { CreateRelatorioUseCase } from "./create-relatorio-use-case.js";
import { CreatePlanilhaUseCase } from "./create-planilha-use-case.js";
import path from "node:path";

type fileType = MultipartFile["file"];

type RequestType = {
  file: fileType;
  filename: string;
  userId: string;
};

export class ImportFIleCSVReportUseCase {
  constructor(
    private readonly createRelatorioUseCase: CreateRelatorioUseCase,
    private readonly createPlanilhaUseCase: CreatePlanilhaUseCase,
  ) {}

  async execute({ file, filename, userId }: RequestType) {
    const filePath = path.join(__dirname, "..", "..", "uploads", filename);

    const pump = util.promisify(pipeline);
    await pump(file, fs.createWriteStream(filePath));

    const streamFile = fs.createReadStream(filePath);

    const csvParse = parse({
      delimiter: ";",
      skipEmptyLines: true,
      fromLine: 2,
    });

    const linesParse = streamFile.pipe(csvParse);

    const { id: planilhaId } = await this.createPlanilhaUseCase.execute({
      urlArquivo: filePath.toString(),
    });

    for await (const line of linesParse) {
      const linha = line[0].split(",");
      const valor = linha[0];
      const descricao = linha[1];
      const classificacao = linha[2];
      const data = linha[3];
      const banco = linha[4];

      await this.createRelatorioUseCase.execute({
        banco,
        classificacao,
        data: new Date(`${data}T00:00:00.000Z`),
        descricao,
        tipo: classificacao,
        valor,
        planilhaId: planilhaId,
      });
    }

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    return "ok";
  }
}
