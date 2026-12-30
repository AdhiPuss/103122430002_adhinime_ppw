import {
  Controller,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';

import { AiService } from './ai.service.js';
import { GenerateAnimeDto } from './dto/generate-anime.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('ai')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('generate-anime')
  generateAnime(@Body() dto: GenerateAnimeDto) {
    return this.aiService.generateAnime(dto.deskripsi);
  }
}
