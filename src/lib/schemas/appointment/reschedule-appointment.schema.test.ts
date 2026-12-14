import { describe, expect, it } from "vitest";
import { rescheduleAppointmentSchema } from "./reschedule-appointment.schema";

describe("rescheduleAppointmentSchema", () => {
	const futureDate = new Date();
	futureDate.setDate(futureDate.getDate() + 7);

	it("aceita scheduledAt como Date no futuro", () => {
		const result = rescheduleAppointmentSchema.safeParse({
			scheduledAt: futureDate,
		});
		expect(result.success).toBe(true);
	});

	it("rejeita scheduledAt como string", () => {
		const result = rescheduleAppointmentSchema.safeParse({
			scheduledAt: "2027-07-10T10:00:00",
		});
		expect(result.success).toBe(false);
	});

	it("rejeita scheduledAt no passado", () => {
		const pastDate = new Date();
		pastDate.setDate(pastDate.getDate() - 1);
		const result = rescheduleAppointmentSchema.safeParse({
			scheduledAt: pastDate,
		});
		expect(result.success).toBe(false);
	});

	it("rejeita reason com mais de 500 caracteres", () => {
		const result = rescheduleAppointmentSchema.safeParse({
			scheduledAt: futureDate,
			reason: "a".repeat(501),
		});
		expect(result.success).toBe(false);
	});
});
