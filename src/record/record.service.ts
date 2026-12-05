import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { HashService } from '../common/hash.service.js';
import {
  CreateRecordDto,
  RecordResponseDto,
  UpdateRecordDto,
} from './dto/record.dto.js';
import { RecordEntity } from './record.entity.js';
import { RECORD_REPOSITORY } from './record.providers.js';

@Injectable()
export class RecordService {
  constructor(
    @Inject(RECORD_REPOSITORY)
    private readonly recordRepository: Repository<RecordEntity>,
    private readonly hashService: HashService,
  ) {}

  private toDto(record: RecordEntity): RecordResponseDto {
    return { id: record.id, name: record.name, content: record.content };
  }

  private async getRecord(id: number): Promise<RecordEntity> {
    const record = await this.recordRepository.findOneBy({ id });
    if (!record) {
      throw new NotFoundException(`Record with id ${id} not found`);
    }
    return record;
  }

  async findAll(): Promise<RecordResponseDto[]> {
    const records = await this.recordRepository.find({ order: { id: 'ASC' } });
    return records.map((record) => this.toDto(record));
  }

  async findOne(id: number): Promise<RecordResponseDto> {
    return this.toDto(await this.getRecord(id));
  }

  async findOneDecoded(id: number): Promise<RecordResponseDto> {
    const record = await this.getRecord(id);
    return {
      ...this.toDto(record),
      content: this.hashService.DecodeString(record.content),
    };
  }

  async create(dto: CreateRecordDto): Promise<RecordResponseDto> {
    const record = this.recordRepository.create({
      name: dto.name,
      content: this.hashService.EncodeString(dto.content),
    });
    return this.toDto(await this.recordRepository.save(record));
  }

  async update(id: number, dto: UpdateRecordDto): Promise<RecordResponseDto> {
    const record = await this.getRecord(id);
    if (dto.name !== undefined) {
      record.name = dto.name;
    }
    if (dto.content !== undefined) {
      record.content = this.hashService.EncodeString(dto.content);
    }
    return this.toDto(await this.recordRepository.save(record));
  }

  async remove(id: number): Promise<void> {
    const record = await this.getRecord(id);
    await this.recordRepository.remove(record);
  }
}
