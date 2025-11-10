import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../../db/drizzle.service';
import { events } from '../../db/schema/events';

@Injectable()
export class EventsService {
  constructor(private readonly db: DrizzleService) {}
  async create(dto: { name: string; totalSeats: number }) {
    const [row] = await this.db.db.insert(events).values({
      name: dto.name,
      totalSeats: dto.totalSeats,
    }).returning();
    return row;
  }
}
