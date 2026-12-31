import type { z } from "zod";
import type {
	walkInPaymentMethodSchema,
	walkInPaymentStatusSchema,
} from "./walk-in-appointment.schema";

/** Body of POST /appointments/walk-in. The CPF goes only in the body, never in a URL. */
export type WalkInPayload = {
	patientName: string;
	patientCpf: string;
	patientPhone?: string;
	/** Birth date the patient presents; the server compares it with the account before linking. */
	patientBirthDate?: string;
	professionalId: string;
	performedAt: string;
	reason?: string;
	paymentStatus: z.infer<typeof walkInPaymentStatusSchema>;
	paymentAmount?: number;
	paymentMethod?: z.infer<typeof walkInPaymentMethodSchema>;
};
