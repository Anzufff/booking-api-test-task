import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateEventDto {
  @ApiProperty({ example: 'JS Conf' })
  @IsString() @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 100 })
  @IsInt() @Min(1)
  totalSeats!: number;
}
