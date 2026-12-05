import { ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';
import { RecordEntity } from '../record/record.entity.js';

export const DATA_SOURCE = 'DATA_SOURCE';

export const databaseProviders = [
  {
    provide: DATA_SOURCE,
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => {
      const dataSource = new DataSource({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: Number(configService.get<string>('DB_PORT')),
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        entities: [RecordEntity],
        synchronize: true,
      });
      return dataSource.initialize();
    },
  },
];
