import { DataSource } from 'typeorm';
import { DATA_SOURCE } from '../database/database.providers.js';
import { RecordEntity } from './record.entity.js';

export const RECORD_REPOSITORY = 'RECORD_REPOSITORY';

export const recordProviders = [
  {
    provide: RECORD_REPOSITORY,
    inject: [DATA_SOURCE],
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(RecordEntity),
  },
];
