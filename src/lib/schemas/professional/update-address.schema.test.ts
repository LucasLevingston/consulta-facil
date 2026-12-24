import { describe, expect, it } from "vitest";
import { updateAddressSchema } from "./update-address.schema";

describe("updateAddressSchema", () => {
	it("accepts empty object", () => {
		const result = updateAddressSchema.safeParse({});
		expect(result.success).toBe(true);
	});

	it("accepts all fields populated", () => {
		const result = updateAddressSchema.safeParse({
			city: "São Paulo",
			state: "SP",
			address: "Rua Principal",
			zipCode: "01310-100",
			neighborhood: "Centro",
			streetNumber: "123",
			complement: "Apto 456",
			latitude: -23.5505,
			longitude: -46.6333,
		});
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.city).toBe("São Paulo");
			expect(result.data.latitude).toBe(-23.5505);
		}
	});

	it("accepts null values", () => {
		const result = updateAddressSchema.safeParse({
			city: null,
			state: null,
			address: null,
			zipCode: null,
			neighborhood: null,
			streetNumber: null,
			complement: null,
			latitude: null,
			longitude: null,
		});
		expect(result.success).toBe(true);
	});

	it("accepts mixed null and string values", () => {
		const result = updateAddressSchema.safeParse({
			city: "Rio de Janeiro",
			state: null,
			address: "Av. Paulista",
			zipCode: null,
			neighborhood: "Bela Vista",
		});
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.city).toBe("Rio de Janeiro");
			expect(result.data.state).toBeNull();
		}
	});

	it("accepts valid latitude and longitude", () => {
		const result = updateAddressSchema.safeParse({
			latitude: 0,
			longitude: 0,
		});
		expect(result.success).toBe(true);
	});

	it("accepts negative coordinates", () => {
		const result = updateAddressSchema.safeParse({
			latitude: -90,
			longitude: -180,
		});
		expect(result.success).toBe(true);
	});

	it("accepts maximum coordinate values", () => {
		const result = updateAddressSchema.safeParse({
			latitude: 90,
			longitude: 180,
		});
		expect(result.success).toBe(true);
	});

	it("rejects non-number coordinates", () => {
		const result = updateAddressSchema.safeParse({
			latitude: "not a number" as unknown,
			longitude: 46.6333,
		});
		expect(result.success).toBe(false);
	});

	it("accepts empty strings", () => {
		const result = updateAddressSchema.safeParse({
			city: "",
			state: "",
			address: "",
		});
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.city).toBe("");
		}
	});

	it("accepts partial address components", () => {
		const result = updateAddressSchema.safeParse({
			city: "Belo Horizonte",
			state: "MG",
		});
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.city).toBe("Belo Horizonte");
			expect(result.data.address).toBeUndefined();
		}
	});
});
