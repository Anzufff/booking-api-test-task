CREATE TABLE "bookings" (
  "id" serial PRIMARY KEY NOT NULL,
  "event_id" integer NOT NULL,
  "user_id" varchar(255) NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "events" (
  "id" serial PRIMARY KEY NOT NULL,
  "name" varchar(255) NOT NULL,
  "total_seats" integer NOT NULL
);

ALTER TABLE "bookings"
  ADD CONSTRAINT "bookings_event_id_events_id_fk"
  FOREIGN KEY ("event_id") REFERENCES "public"."events"("id")
  ON DELETE cascade ON UPDATE no action;

CREATE UNIQUE INDEX IF NOT EXISTS "bookings_event_user_unique"
  ON "bookings" ("event_id","user_id");

CREATE INDEX IF NOT EXISTS "bookings_event_idx"
  ON "bookings" ("event_id");
