-- CreateTable
CREATE TABLE "todo" (
    "id" SERIAL NOT NULL,
    "texto" VARCHAR NOT NULL,
    "completedAt" TIMESTAMP,

    CONSTRAINT "todo_pkey" PRIMARY KEY ("id")
);
