import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
@Injectable()
export class TrialsService {
  constructor(private db: PrismaService) {}
  list(userId: string) { return this.db.trial.findMany({ where:{ userId }, orderBy:{ trialEndAt:'asc' } }); }
  create(dto: any) { return this.db.trial.create({ data: dto }); }
  startCancel(id: string) { /* enqueue Celery job */ return { jobId: id }; }
}
