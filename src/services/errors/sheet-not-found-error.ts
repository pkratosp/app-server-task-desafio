export class SheetNotFoundError extends Error {
  constructor() {
    super("Planilha não encontrada")
  }
}