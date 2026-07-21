/*
  Warnings:

  - Added the required column `planilha_id` to the `Relatorio` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Relatorio" ADD COLUMN     "planilha_id" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "PlanilhaSalva" (
    "id" TEXT NOT NULL,
    "urlArquivo" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PlanilhaSalva_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Relatorio" ADD CONSTRAINT "Relatorio_planilha_id_fkey" FOREIGN KEY ("planilha_id") REFERENCES "PlanilhaSalva"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
