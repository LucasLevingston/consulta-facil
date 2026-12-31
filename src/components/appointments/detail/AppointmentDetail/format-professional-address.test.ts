import { describe, expect, it } from "vitest";
import { formatProfessionalAddress } from "./format-professional-address";

describe("formatProfessionalAddress", () => {
	it("joins street, number, complement, neighborhood, city, state and zip", () => {
		expect(
			formatProfessionalAddress({
				address: "Rua das Flores",
				streetNumber: "100",
				complement: "Sala 2",
				neighborhood: "Centro",
				zipCode: "58700000",
				city: "Patos",
				state: "PB",
			}),
		).toEqual([
			"Rua das Flores, 100",
			"Sala 2",
			"Centro",
			"Patos - PB",
			"CEP 58700000",
		]);
	});

	it("skips empty fields", () => {
		expect(formatProfessionalAddress({ city: "Patos", state: null })).toEqual([
			"Patos",
		]);
	});

	it("returns no lines when every field is empty", () => {
		expect(formatProfessionalAddress({})).toEqual([]);
	});
});
