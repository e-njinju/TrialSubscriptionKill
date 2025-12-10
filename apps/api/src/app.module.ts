import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { TrialsModule } from './trials/trials.module';
@Module({ imports: [PrismaModule, TrialsModule] })
export class AppModule {}
