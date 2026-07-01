export type BookingFormValues = {
  name: string;
  whatsapp: string;
  rentalDate: string;
  destination: string;
  car: string;
  website?: string;
};

export type BookingLead = BookingFormValues & {
  id: string;
  leadCode: string;
  status: "new" | "contacted" | "checking_unit" | "available" | "not_available" | "confirmed" | "cancelled" | "completed" | "spam";
  source: string;
  createdAt: string;
};
