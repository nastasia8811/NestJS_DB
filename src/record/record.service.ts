import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { HashService } from '../common/hash.service.js';
import { CreateRecordDto, RecordResponseDto, UpdateRecordDto } from './dto/record.dto.js';
import { RecordEntity } from './record.entity.js';

@Injectable()
export class RecordService {
    private records: RecordEntity[] = [];
    private nextId = 1;

    constructor(private readonly hashService: HashService) {}

    private toDto(record: RecordEntity): RecordResponseDto {
        return { id: record.id, name: record.name, content: record.content };
    }

    private getRecord(id: number): RecordEntity {
        const record = this.records.find((item) => item.id === id);
        if (!record) {
            throw new NotFoundException(`Record with id ${id} not found`);
        }
        return record;
    }

    findAll(): RecordResponseDto[] {
        return this.records.map((record) => this.toDto(record));
    }

    findOne(id: number): RecordResponseDto {
        return this.toDto(this.getRecord(id));
    }

    findOneDecoded(id: number): RecordResponseDto {
        const record = this.getRecord(id);
        return { ...this.toDto(record), content: this.hashService.DecodeString(record.content) };
    }

    create(dto: CreateRecordDto): RecordResponseDto {
        if (!dto?.name || !dto?.content) {
            throw new BadRequestException('name and content are required');
        }
        const record: RecordEntity = {
            id: this.nextId++,
            name: dto.name,
            content: this.hashService.EncodeString(dto.content),
        };
        this.records.push(record);
        return this.toDto(record);
    }

    update(id: number, dto: UpdateRecordDto): RecordResponseDto {
        const record = this.getRecord(id);
        record.name = dto.name;
        record.content = this.hashService.EncodeString(dto.content);
        return this.toDto(record);
    }

    remove(id: number): void {
        const record = this.getRecord(id);
        this.records = this.records.filter((item) => item.id !== record.id);
    }
}