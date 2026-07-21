import { FastifyInstance } from "fastify";
import { HandleReport } from "./report";
const handleReport = new HandleReport();

export async function appRouteReport(app: FastifyInstance) {
  app.post("/import/sheet", (...args) => handleReport.importSheet(...args));
  app.get("/generate/pdf/:sheetId", (...args) => handleReport.generatePdf(...args));
}
