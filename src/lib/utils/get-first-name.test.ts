import { describe, expect, it } from "vitest";
import { getFirstName } from "./get-first-name";

describe("getFirstName", () => {
	it("null/undefined → empty string", () => {
		expect(getFirstName(null)).toBe("");
		expect(getFirstName(undefined)).toBe("");
	});

	it("returns the first token of a plain name", () => {
		expect(getFirstName("Ana Souza")).toBe("Ana");
	});

	it("skips a title with a dot", () => {
		expect(getFirstName("Dra. Ana Souza")).toBe("Ana");
		expect(getFirstName("Dr. João Silva")).toBe("João");
	});

	it("skips titles without a dot and in any case", () => {
		expect(getFirstName("Sr Pedro Lima")).toBe("Pedro");
		expect(getFirstName("SRA. Maria")).toBe("Maria");
	});

	it("skips consecutive titles", () => {
		expect(getFirstName("Dr. Sr. Carlos")).toBe("Carlos");
	});

	it("only a title → empty string", () => {
		expect(getFirstName("Dra.")).toBe("");
	});

	it("ignores extra whitespace", () => {
		expect(getFirstName("  Dra.   Ana  Souza ")).toBe("Ana");
	});

	it("does not treat names that merely start with a title as titles", () => {
		expect(getFirstName("Drake Lopes")).toBe("Drake");
		expect(getFirstName("Srta. Bia")).toBe("Srta.");
	});
});
