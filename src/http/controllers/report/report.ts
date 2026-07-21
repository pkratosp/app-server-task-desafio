import { FastifyReply, FastifyRequest } from "fastify";
import { makeGeneratePdfUseCase } from "src/services/factores/reports_make/make-gerenate-pdf-use-case";
import { makeImportFileCSVReportUseCase } from "src/services/factores/reports_make/make-import-file-csv-report-use-case";
import { z } from "zod";

export class HandleReport {
  public async importSheet(req: FastifyRequest, reply: FastifyReply) {
    try {
      const data = await req.file();

      const userJWT = await req.jwtDecode();

      const userJWTShecma = z.object({
        id: z.string().uuid(),
      });

      const userJWTZod = userJWTShecma.parse(userJWT);

      if (data?.mimetype === "text/csv") {
        const _makeImportFileCSVReportUseCase =
          await makeImportFileCSVReportUseCase();

        await _makeImportFileCSVReportUseCase.execute({
          file: data.file,
          filename: data.filename,
          userId: userJWTZod.id,
        });

        reply.status(200).send();
      } else {
        throw new Error("Arquivo não permitido");
      }
    } catch (error) {
      if (error instanceof Error) {
        return reply.status(500).send(error.message);
      }

      throw error;
    }
  }
  public async generatePdf(req: FastifyRequest, reply: FastifyReply) {
    try {
      const { params } = req;

      const paramShecma = z.object({
        sheetId: z.string().uuid(),
      });
      const paramZod = paramShecma.parse(params);

      const _makeGeneratePdfUseCase = await makeGeneratePdfUseCase();

      const pdf = await _makeGeneratePdfUseCase.execute({
        planilhaId: paramZod.sheetId,
      });
      return reply.type("application/pdf").send(pdf);
    } catch (error) {
      if (error instanceof Error) {
        return reply.status(500).send(error.message);
      }

      throw error;
    }
  }
}
