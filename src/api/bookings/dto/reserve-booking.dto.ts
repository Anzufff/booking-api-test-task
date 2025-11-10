import { IsString, IsInt, IsDefined, IsNotEmpty, IsPositive } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class ReserveBookingDto {
  @IsInt()
  @IsPositive()
  @IsDefined()
  @ApiProperty({example: 1, description: 'ID of the event to book'})
  event_id: number;
  
  @IsString()
  @IsNotEmpty()
  @IsDefined()
  @ApiProperty({example: 12, description: 'Unique user ID'})
  user_id: string;
}