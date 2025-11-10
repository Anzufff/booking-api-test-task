import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { ReserveBookingDto} from './dto/reserve-booking.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';

@ApiTags('Bookings')
@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) { }

  @Post('reserve')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Reserve a seat for an event' })
  @ApiBody({ type: ReserveBookingDto })
  @ApiResponse({ status: 201, description: 'Booking created successfully' })
  @ApiResponse({ status: 404, description: 'Event not found' })
  @ApiResponse({ status: 400, description: 'Already booked or no seats available' })
  @ApiResponse({ status: 500, description: 'Unexpected server error' })
  async reserve(@Body() dto: ReserveBookingDto) {
    await this.bookingsService.reserve(dto.event_id, dto.user_id);
    return { success: true };
  }
}
