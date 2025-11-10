import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { DrizzleService } from '../../db/drizzle.service';
import { bookings } from '../../db/schema/bookings';
import { events } from '../../db/schema/events';
import { and, eq, sql } from 'drizzle-orm';

@Injectable()
export class BookingsService {
  constructor(private readonly drizzle: DrizzleService) {}

  async reserve(eventId: number, userId: string) {
    const db = this.drizzle.db;

    return db.transaction(async (tx) => {
      //  Lock event
      const [event] = await tx
        .select({
          id: events.id,
          totalSeats: events.totalSeats, 
        })
        .from(events)
        .where(eq(events.id, eventId))
        .for('update');

      if (!event) {
        throw new NotFoundException('EVENT_NOT_FOUND');
      }

      // Check bookings
      const existing = await tx
        .select({ id: bookings.id })
        .from(bookings)
        .where(and(eq(bookings.eventId, eventId), eq(bookings.userId, userId)));

      if (existing.length > 0) {
        throw new BadRequestException('ALREADY_BOOKED');
      }

      // Count number of occupied seats
      const [{ cnt }] = await tx
        .select({ cnt: sql<string>`count(${bookings.id})` })
        .from(bookings)
        .where(eq(bookings.eventId, eventId));

      const booked = Number(cnt);
      const limit =
        Number((event as any).totalSeats ?? (event as any).total_seats);

      if (booked >= limit) {
        throw new BadRequestException('NO_SEATS');
      }

      // Create a booking
      await tx.insert(bookings).values({ eventId, userId });

      return { success: true };
    });
  }
}


