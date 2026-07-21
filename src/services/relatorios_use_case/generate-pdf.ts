import { PlanilhaRepository } from "src/repositories/planilha-repository";
import { SheetNotFoundError } from "../errors/sheet-not-found-error";
import { agruparPorBanco } from "src/helpers/agrupor-por-grupo";
import { formatarData, formatarMoeda } from "src/helpers/formatters";
import path from "node:path";
import puppeteer from "puppeteer";
import ejs from "ejs";

type GeneratePdfType = {
  planilhaId: string;
};

export class GeneratePdf {
  constructor(private readonly planilhaRepository: PlanilhaRepository) {}
  async execute({ planilhaId }: GeneratePdfType) {
    const planilha = await this.planilhaRepository.buscarPlanilha(planilhaId);

    if (!planilha) {
      throw new SheetNotFoundError();
    }

    const bancos = agruparPorBanco(planilha.relatorio);

    const datas = planilha.relatorio.map((r) => r.data);
    const periodoInicio = formatarData(
      new Date(Math.min(...datas.map((d) => d.getTime()))),
    );
    const periodoFim = formatarData(
      new Date(Math.max(...datas.map((d) => d.getTime()))),
    );

    const html = await ejs.renderFile(
      path.join(__dirname, "../../templates/relatorio.ejs"),
      {
        bancos,
        periodoInicio,
        periodoFim,
        formatarData,
        formatarMoeda,
      },
    );

    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"], // importante se rodar em container/CI
    });

    try {
      const page = await browser.newPage();
      await page.setContent(html);

      const pdfBuffer = await page.pdf({
        format: "A4",
        printBackground: true, // essencial, senão perde as cores de fundo
        margin: { top: "20px", bottom: "20px", left: "0", right: "0" },
      });

      return Buffer.from(pdfBuffer);
    } finally {
      await browser.close();
    }
  }
}
