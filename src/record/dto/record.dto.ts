import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateRecordDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    content: string;
}

export class UpdateRecordDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    name?: string;

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    content?: string;
}

export class RecordResponseDto {
    id: number;
    name: string;
    content: string;
}