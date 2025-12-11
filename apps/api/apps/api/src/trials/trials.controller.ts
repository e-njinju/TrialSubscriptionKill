<<'EOF'
import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { TrialsService } from './trials.service';

@Controller('trials')
export class TrialsController {
  constructor(private readonly svc: TrialsService) {}

  @Get()
  list(@Query('userId') userId: string) {
    return this.svc.list(userId);
  }

  @Post()
  create(@Body() dto: any) {
    return this.svc.create(dto);
  }

  @Post(':id/cancel')
  cancel(@Param('id') id: string) {
    return this.svc.startCancel(id);
  }
}
EOF
