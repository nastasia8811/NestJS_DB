import { Module } from '@nestjs/common';
import { CommonModule } from '../common/common.module.js';
import { RecordController } from './record.controller.js';
import { RecordService } from './record.service.js';

@Module({
  imports: [CommonModule],
  controllers: [RecordController],
  providers: [RecordService],
})
export class RecordModule {}