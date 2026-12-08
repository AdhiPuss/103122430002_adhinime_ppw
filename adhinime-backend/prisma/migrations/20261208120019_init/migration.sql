-- CreateTable
CREATE TABLE "Anime" (
    "id" SERIAL NOT NULL,
    "judul" TEXT NOT NULL,
    "gambar" TEXT NOT NULL DEFAULT '',
    "genre" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "rating" DOUBLE PRECISION,
    "episode" INTEGER,
    "status" TEXT NOT NULL,
    "popularitas" INTEGER NOT NULL DEFAULT 0,
    "tren" INTEGER NOT NULL DEFAULT 0,
    "sinopsis" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Anime_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Anime_judul_key" ON "Anime"("judul");
