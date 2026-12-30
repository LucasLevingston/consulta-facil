import { describe, expect, it } from "vitest";
import type { ClinicWorkingHoursItem } from "@/lib/schemas/schedule/clinic-working-hours-item.schema";
import { getClinicHoursError } from "./clinic-hours-validation";

const row = (
	patch: Partial<ClinicWorkingHoursItem> = {},
): ClinicWorkingHoursItem => ({
	dayOfWeek: "MONDAY",
	openTime: "08:00",
	closeTime: "18:00",
	isOpen: true,
	...patch,
});

describe("getClinicHoursError", () => {
	it("returns null when open days close after opening", () => {
		expect(getClinicHoursError([row()])).toBeNull();
	});

	it("flags an open day whose close is not after open", () => {
		const msg = getClinicHoursError([
			row({ openTime: "18:00", closeTime: "08:00" }),
		]);
		expect(msg).toContain("Segunda");
		expect(msg).toContain("fechamento");
	});

	it("flags close equal to open", () => {
		expect(getClinicHoursError([row({ closeTime: "08:00" })])).not.toBeNull();
	});

	it("ignores closed days", () => {
		expect(
			getClinicHoursError([
				row({ isOpen: false, openTime: "18:00", closeTime: "08:00" }),
			]),
		).toBeNull();
	});
});
