import { Module } from '@nestjs/common';
import { AiController } from './ai.controller.js';
import { AiService } from './ai.service.js';
import { AuthModule } from '../auth/auth.module.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [
    AuthModule,
    PrismaModule,
  ],
  controllers: [AiController],
  providers: [AiService],
})
export class AiModule {}