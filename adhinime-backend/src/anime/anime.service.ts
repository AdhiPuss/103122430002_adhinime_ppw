import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateAnimeDto } from './dto/create-anime.dto.js';
import { UpdateAnimeDto } from './dto/update-anime.dto.js';

@Injectable()
export class AnimeService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createAnimeDto: CreateAnimeDto) {
    const duplikat = await this.prisma.anime.findFirst({
      where: {
        judul: {
          equals: createAnimeDto.judul,
          mode: 'insensitive',
        },
      },
    });

    if (duplikat) {
      throw new ConflictException('Anime sudah terdaftar');
    }

    return this.prisma.anime.create({
      data: {
        ...createAnimeDto,
        gambar: createAnimeDto.gambar ?? '',
        genre: createAnimeDto.genre ?? [],
        rating: createAnimeDto.rating ?? null,
        episode: createAnimeDto.episode ?? null,
        popularitas: createAnimeDto.popularitas ?? 0,
        tren: createAnimeDto.tren ?? 0,
        sinopsis: createAnimeDto.sinopsis ?? '',
      },
    });
  }

  async findAll() {
    return this.prisma.anime.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const data = await this.prisma.anime.findUnique({
      where: { id },
    });

    if (!data) {
      throw new NotFoundException('Anime tidak ditemukan');
    }

    return data;
  }

  async update(id: number, updateAnimeDto: UpdateAnimeDto) {
    await this.findOne(id);

    if (updateAnimeDto.judul) {
      const duplikat = await this.prisma.anime.findFirst({
        where: {
          id: { not: id },
          judul: {
            equals: updateAnimeDto.judul,
            mode: 'insensitive',
          },
        },
      });

      if (duplikat) {
        throw new ConflictException('Anime sudah terdaftar');
      }
    }

    return this.prisma.anime.update({
      where: { id },
      data: updateAnimeDto,
    });
  }


  async filterByStatus(status: string) {
    return this.prisma.anime.findMany({
      where: {
        status: {
          equals: status,
          mode: 'insensitive',
        },
      },
      orderBy: {
        id: 'asc',
      },
    });
  }

  async count(status?: string) {
    return this.prisma.anime.count({
      where: status
        ? {
            status: {
              equals: status,
              mode: 'insensitive',
            },
          }
        : undefined,
    });
  }

  async remove(id: number) {
    const data = await this.findOne(id);

    await this.prisma.anime.delete({
      where: { id },
    });

    return {
      message: 'Anime berhasil dihapus',
      data,
    };
  }
}
