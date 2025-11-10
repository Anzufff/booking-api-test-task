import { relations } from 'drizzle-orm';
import { events } from './events';
import { bookings } from './bookings';

export { events } from './events';
export { bookings } from './bookings';

export const eventsRelations = relations(events, ({ many }) => ({
  bookings: many(bookings),
}));

export const bookingsRelations = relations(bookings, ({ one }) => ({
  event: one(events, {
    fields: [bookings.eventId],
    references: [events.id],
  }),
}));
