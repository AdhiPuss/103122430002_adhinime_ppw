import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe, 
  UseGuards,
} from '@nestjs/common';

import { AnimeService } from './anime.service.js';
import { CreateAnimeDto } from './dto/create-anime.dto.js';
import { UpdateAnimeDto } from './dto/update-anime.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@Controller('anime')
@UseGuards(JwtAuthGuard)
export class AnimeController {
  constructor(private readonly animeService: AnimeService) {}

  // GET: Menampilkan semua anime
  @Get()
  findAll() {
    return this.animeService.findAll();
  }

  // menghitung anime dengan status tertentu
  @Get('count')
  count(@Query('status') status?: string) {
    return this.animeService.count(status);
  }

  // Mengambil anime berdasarkan status, misalnya Completed atau Ongoing
  @Get('filter')
  filterByStatus(@Query('status') status: string) {
    return this.animeService.filterByStatus(status);
  }
  
  // GET: Menampilkan anime berdasarkan ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.animeService.findOne(id);
  }

  // POST: Menambahkan anime
  @Post()
  create(@Body() createAnimeDto: CreateAnimeDto) {
    return this.animeService.create(createAnimeDto);
  }

  // PATCH: Mengubah data anime
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateAnimeDto: UpdateAnimeDto,
  ) {
    return this.animeService.update(id, updateAnimeDto);
  }

  // DELETE: Menghapus anime
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.animeService.remove(id);
  }
}