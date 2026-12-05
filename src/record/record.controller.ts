import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { Protected } from '../common/protected.decorator.js';
import { CreateRecordDto, UpdateRecordDto } from './dto/record.dto.js';
import { RecordService } from './record.service.js';

@Controller('record')
@Protected()
export class RecordController {
    constructor(private readonly recordService: RecordService) {}

    @Get()
    findAll() {
        return this.recordService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.recordService.findOne(id);
    }

    @Get(':id/decoded')
    findOneDecoded(@Param('id', ParseIntPipe) id: number) {
        return this.recordService.findOneDecoded(id);
    }

    @Post()
    create(@Body() dto: CreateRecordDto) {
        return this.recordService.create(dto);
    }

    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateRecordDto) {
        return this.recordService.update(id, dto);
    }

    @Delete(':id')
    @HttpCode(204)
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.recordService.remove(id);
    }
}