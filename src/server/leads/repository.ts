import { promises as fs } from "node:fs";
import path from "node:path";
import { desc } from "drizzle-orm";
import type { BookingLead } from "@/types/forms";
import type { BookingInput } from "@/lib/validations/booking";
import { bookingLeadsTable } from "@/server/db/schema";
import { getDatabase } from "@/server/db";
import { normalizeWhatsapp } from "@/lib/whatsapp";

const dataPath = path.join(process.cwd(), ".data", "booking-leads.json");

function makeLead(input: BookingInput): BookingLead {
  const now = new Date();
  return {
    id: crypto.randomUUID(),
    leadCode: `JR-${now.toISOString().slice(0, 10).replaceAll("-", "")}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`,
    name: input.name,
    whatsapp: normalizeWhatsapp(input.whatsapp),
    rentalDate: input.rentalDate,
    destination: input.destination,
    car: input.car,
    status: "new",
    source: "website",
    createdAt: now.toISOString(),
  };
}

async function readLocal(): Promise<BookingLead[]> {
  try {
    return JSON.parse(await fs.readFile(dataPath, "utf8")) as BookingLead[];
  } catch {
    return [];
  }
}

export async function createLead(input: BookingInput): Promise<BookingLead> {
  const lead = makeLead(input);
  const db = getDatabase();
  if (db) {
    await db.insert(bookingLeadsTable).values({
      id: lead.id,
      leadCode: lead.leadCode,
      name: lead.name,
      whatsapp: lead.whatsapp,
      rentalDate: lead.rentalDate,
      destination: lead.destination,
      selectedCar: lead.car,
      source: lead.source,
      status: lead.status,
    });
    return lead;
  }
  await fs.mkdir(path.dirname(dataPath), { recursive: true });
  const current = await readLocal();
  await fs.writeFile(dataPath, JSON.stringify([lead, ...current], null, 2), "utf8");
  return lead;
}

export async function getLeads(): Promise<BookingLead[]> {
  const db = getDatabase();
  if (!db) return readLocal();
  const rows = await db.select().from(bookingLeadsTable).orderBy(desc(bookingLeadsTable.createdAt)).limit(200);
  return rows.map((row) => ({
    id: row.id,
    leadCode: row.leadCode,
    name: row.name,
    whatsapp: row.whatsapp,
    rentalDate: row.rentalDate,
    destination: row.destination,
    car: row.selectedCar,
    status: row.status as BookingLead["status"],
    source: row.source,
    createdAt: row.createdAt.toISOString(),
  }));
}
