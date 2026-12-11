import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class CreateWordListItemDto {
  @ApiProperty({ type: Number })
  @IsInt()
  @Min(1)
  wordId!: number;
}
