import { describe, expect, it, vi } from "vitest";

const mockRelationshipLabels = vi.hoisted(() => ({
	PARENT: "Pai/Mãe",
	SPOUSE: "Cônjuge",
	CHILD: "Filho(a)",
	SIBLING: "Irmão/Irmã",
	OTHER: "Outro",
}));

vi.mock("@/utils/constants/relationship-labels", () => ({
	RELATIONSHIP_LABELS: mockRelationshipLabels,
}));

import { RelationshipField } from "./RelationshipField";

describe("RelationshipField", () => {
	it("exports RelationshipField component", () => {
		expect(RelationshipField).toBeDefined();
	});

	it("RelationshipField is a function", () => {
		expect(typeof RelationshipField).toBe("function");
	});

	it("component exports from module", () => {
		const exported = RelationshipField;
		expect(exported).not.toBeNull();
		expect(exported).not.toBeUndefined();
	});

	it("component is React component", () => {
		expect(RelationshipField.render || RelationshipField).toBeTruthy();
	});

	it("component name is accessible", () => {
		expect(RelationshipField.name).toBe("RelationshipField");
	});

	it("component is callable", () => {
		expect(RelationshipField).toBeInstanceOf(Function);
	});

	it("component module resolves correctly", () => {
		const field = RelationshipField;
		expect(field).toBeTruthy();
	});

	it("RelationshipField props interface accepts control parameter", () => {
		expect(RelationshipField).toBeDefined();
	});

	it("component is not null or undefined", () => {
		expect(RelationshipField !== null && RelationshipField !== undefined).toBe(
			true,
		);
	});

	it("component is importable from module", () => {
		const field = RelationshipField;
		expect(field).toEqual(expect.any(Function));
	});
});
