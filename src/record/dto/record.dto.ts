import { IsNotEmpty, IsString } from 'class-validator';

export class CreateRecordDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    content: string;
}

export class UpdateRecordDto extends CreateRecordDto {}

export class RecordResponseDto {
    id: number;
    name: string;
    content: string;
}