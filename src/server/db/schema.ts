import { boolean, date, integer, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
};

export const fleetsTable = pgTable("fleets", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 120 }).unique().notNull(),
  category: varchar("category", { length: 80 }).notNull(),
  priceLabel: varchar("price_label", { length: 100 }).notNull(),
  startingPrice: integer("starting_price"),
  durationLabel: varchar("duration_label", { length: 80 }).notNull(),
  seats: varchar("seats", { length: 40 }).notNull(),
  driverOption: varchar("driver_option", { length: 80 }).notNull(),
  destinationLabel: varchar("destination_label", { length: 150 }).notNull(),
  shortCaption: text("short_caption").notNull(),
  longDescription: text("long_description"),
  imageUrl: text("image_url").notNull(),
  imageAlt: text("image_alt").notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  ...timestamps,
});

export const bookingLeadsTable = pgTable("booking_leads", {
  id: uuid("id").defaultRandom().primaryKey(),
  leadCode: varchar("lead_code", { length: 32 }).unique().notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  whatsapp: varchar("whatsapp", { length: 24 }).notNull(),
  rentalDate: date("rental_date").notNull(),
  destination: text("destination").notNull(),
  selectedCar: varchar("selected_car", { length: 80 }).notNull(),
  source: varchar("source", { length: 40 }).default("website").notNull(),
  status: varchar("status", { length: 32 }).default("new").notNull(),
  adminNotes: text("admin_notes"),
  ...timestamps,
});

export const pricePackagesTable = pgTable("price_packages", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 120 }).unique().notNull(),
  priceLabel: varchar("price_label", { length: 100 }),
  description: text("description").notNull(),
  duration: varchar("duration", { length: 80 }),
  isFeatured: boolean("is_featured").default(false).notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  ...timestamps,
});

export const serviceAreasTable = pgTable("service_areas", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  slug: varchar("slug", { length: 140 }).unique().notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  description: text("description"),
  isFeatured: boolean("is_featured").default(false).notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  ...timestamps,
});

export const testimonialsTable = pgTable("testimonials", {
  id: uuid("id").defaultRandom().primaryKey(),
  customerName: varchar("customer_name", { length: 100 }).notNull(),
  customerRole: varchar("customer_role", { length: 120 }),
  content: text("content").notNull(),
  source: varchar("source", { length: 100 }),
  isPublished: boolean("is_published").default(false).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  ...timestamps,
});
