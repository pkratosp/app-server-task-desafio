-- CreateTable
CREATE TABLE "Relatorio" (
    "id" TEXT NOT NULL,
    "valor" DECIMAL(65,30) NOT NULL,
    "descricao" VARCHAR(200) NOT NULL,
    "classificacao" VARCHAR(100) NOT NULL,
    "data" TIMESTAMP(3) NOT NULL,
    "banco" VARCHAR(100) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Relatorio_pkey" PRIMARY KEY ("id")
);
