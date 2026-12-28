import { z } from "zod";

/** Occupied interval of a professional, without patient data. scheduledAt is local time (no offset). */
export const busySlotSchema = z.object({
	scheduledAt: z.string(),
	durationMinutes: z.number(),
});

export type BusySlot = z.infer<typeof busySlotSchema>;
