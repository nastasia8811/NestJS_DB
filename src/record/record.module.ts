import { Module } from '@nestjs/common';
import { CommonModule } from '../common/common.module.js';
import { DatabaseModule } from '../database/database.module.js';
import { RecordController } from './record.controller.js';
import { recordProviders } from './record.providers.js';
import { RecordService } from './record.service.js';

@Module({
  imports: [CommonModule, DatabaseModule],
  controllers: [RecordController],
  providers: [...recordProviders, RecordService],
})
export class RecordModule {}