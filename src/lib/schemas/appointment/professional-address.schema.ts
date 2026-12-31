import { z } from "zod";

/** Full professional address, returned only to the participants of a non-canceled in-person appointment. */
export const professionalAddressSchema = z.object({
	address: z.string().nullable().optional(),
	streetNumber: z.string().nullable().optional(),
	complement: z.string().nullable().optional(),
	neighborhood: z.string().nullable().optional(),
	zipCode: z.string().nullable().optional(),
	city: z.string().nullable().optional(),
	state: z.string().nullable().optional(),
});

export type ProfessionalAddress = z.infer<typeof professionalAddressSchema>;
