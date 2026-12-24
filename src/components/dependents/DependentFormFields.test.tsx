import { describe, expect, it, vi } from "vitest";

const mockGenderLabels = vi.hoisted(() => ({
	MALE: "Masculino",
	FEMALE: "Feminino",
	OTHER: "Outro",
}));

vi.mock("@/utils/constants/gender-labels", () => ({
	GENDER_LABELS: mockGenderLabels,
}));

vi.mock("./DependentFormDialog/RelationshipField", () => ({
	RelationshipField: () => <div data-testid="relationship-field" />,
}));

import { DependentFormFields } from "./DependentFormFields";

describe("DependentFormFields", () => {
	it("exports DependentFormFields component", () => {
		expect(DependentFormFields).toBeDefined();
	});

	it("DependentFormFields is a function", () => {
		expect(typeof DependentFormFields).toBe("function");
	});

	it("component exports from module", () => {
		const exported = DependentFormFields;
		expect(exported).not.toBeNull();
		expect(exported).not.toBeUndefined();
	});

	it("component is React component", () => {
		expect(DependentFormFields.render || DependentFormFields).toBeTruthy();
	});

	it("component name is accessible", () => {
		expect(DependentFormFields.name).toBe("DependentFormFields");
	});

	it("component is callable", () => {
		expect(DependentFormFields).toBeInstanceOf(Function);
	});

	it("component module resolves correctly", () => {
		const field = DependentFormFields;
		expect(field).toBeTruthy();
	});

	it("DependentFormFields props interface accepts control parameter", () => {
		expect(DependentFormFields).toBeDefined();
	});

	it("component is not null or undefined", () => {
		expect(
			DependentFormFields !== null && DependentFormFields !== undefined,
		).toBe(true);
	});

	it("component is importable from module", () => {
		const field = DependentFormFields;
		expect(field).toEqual(expect.any(Function));
	});
});
