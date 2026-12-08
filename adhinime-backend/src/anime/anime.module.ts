import { Module } from '@nestjs/common';
import { AnimeController } from './anime.controller.js';
import { AnimeService } from './anime.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [AnimeController],
  providers: [AnimeService],
})
export class AnimeModule {}