import { describe, expect, it } from "vitest";
import type { DependentResponse } from "@/lib/schemas/dependent/dependent-response.schema";
import { dependentsService } from "./dependents.service";

describe("dependents.service", () => {
	const mockDependent: DependentResponse = {
		id: "dep-1",
		name: "Alice",
		cpf: "123.456.789-00",
		birthDate: "2015-01-01",
		gender: "FEMALE",
		relationship: "CHILD",
	};

	const mockDependentNoName: DependentResponse = {
		id: "dep-2",
		name: "",
		cpf: null,
		birthDate: null,
		gender: null,
		relationship: "CHILD",
	};

	const mockDependentNullName: DependentResponse = {
		id: "dep-3",
		name: undefined as never,
		cpf: null,
		birthDate: null,
		gender: null,
		relationship: "CHILD",
	};

	describe("canDelete", () => {
		it("retorna true quando dependent tem um id válido", () => {
			expect(dependentsService.canDelete(mockDependent)).toBe(true);
		});

		it("retorna false quando dependent tem id vazio", () => {
			expect(
				dependentsService.canDelete({
					...mockDependent,
					id: "",
				}),
			).toBe(false);
		});

		it("retorna true mesmo com nome vazio mas id presente", () => {
			expect(dependentsService.canDelete(mockDependentNoName)).toBe(true);
		});

		it("retorna true mesmo com nome undefined mas id presente", () => {
			expect(dependentsService.canDelete(mockDependentNullName)).toBe(true);
		});

		it("retorna false para id nulo", () => {
			expect(
				dependentsService.canDelete({
					...mockDependent,
					id: null as never,
				}),
			).toBe(false);
		});

		it("retorna false para id undefined", () => {
			expect(
				dependentsService.canDelete({
					...mockDependent,
					id: undefined as never,
				}),
			).toBe(false);
		});

		it("retorna true para id com espaços em branco", () => {
			expect(
				dependentsService.canDelete({
					...mockDependent,
					id: "   ",
				}),
			).toBe(true);
		});
	});

	describe("getDisplayName", () => {
		it("retorna o nome quando está definido", () => {
			expect(dependentsService.getDisplayName(mockDependent)).toBe("Alice");
		});

		it("retorna 'Dependente' como fallback quando nome é null", () => {
			expect(dependentsService.getDisplayName(mockDependentNullName)).toBe(
				"Dependente",
			);
		});

		it("retorna string vazia quando nome é string vazia (nullish coalescing não aplica)", () => {
			expect(
				dependentsService.getDisplayName({
					...mockDependent,
					name: "",
				}),
			).toBe("");
		});

		it("retorna o nome mesmo com espaços em branco", () => {
			expect(
				dependentsService.getDisplayName({
					...mockDependent,
					name: "  Bob  ",
				}),
			).toBe("  Bob  ");
		});

		it("retorna o nome com caracteres especiais", () => {
			expect(
				dependentsService.getDisplayName({
					...mockDependent,
					name: "José Maria Silva-Santos",
				}),
			).toBe("José Maria Silva-Santos");
		});

		it("retorna o nome com números", () => {
			expect(
				dependentsService.getDisplayName({
					...mockDependent,
					name: "Child123",
				}),
			).toBe("Child123");
		});

		it("retorna 'Dependente' para undefined", () => {
			expect(
				dependentsService.getDisplayName({
					...mockDependent,
					name: undefined as never,
				}),
			).toBe("Dependente");
		});
	});

	describe("isEditing", () => {
		it("retorna true quando o id do current coincide com o id do target", () => {
			expect(dependentsService.isEditing(mockDependent, mockDependent)).toBe(
				true,
			);
		});

		it("retorna true quando ids são iguais mas objetos diferentes", () => {
			const otherDependent: DependentResponse = {
				...mockDependent,
				name: "Different Name",
			};
			expect(dependentsService.isEditing(mockDependent, otherDependent)).toBe(
				true,
			);
		});

		it("retorna false quando ids são diferentes", () => {
			expect(
				dependentsService.isEditing(mockDependent, mockDependentNoName),
			).toBe(false);
		});

		it("retorna false quando current é null", () => {
			expect(dependentsService.isEditing(null, mockDependent)).toBe(false);
		});

		it("retorna false quando current é undefined", () => {
			expect(dependentsService.isEditing(undefined, mockDependent)).toBe(false);
		});

		it("retorna false comparando null com null (current é null, então undefined?.id === null.id não pode ser true)", () => {
			// When current is null, current?.id returns undefined
			// undefined === mockDependent.id will always be false
			expect(dependentsService.isEditing(null, mockDependent)).toBe(false);
		});

		it("retorna true quando ambos têm mesmo id mas diferente name", () => {
			const dependent1: DependentResponse = {
				...mockDependent,
				id: "same-id",
				name: "Name1",
			};
			const dependent2: DependentResponse = {
				...mockDependent,
				id: "same-id",
				name: "Name2",
			};
			expect(dependentsService.isEditing(dependent1, dependent2)).toBe(true);
		});

		it("retorna false quando current id é string vazia", () => {
			expect(
				dependentsService.isEditing(
					{ ...mockDependent, id: "" },
					mockDependent,
				),
			).toBe(false);
		});

		it("retorna true quando target id é string vazia e current também é", () => {
			expect(
				dependentsService.isEditing(
					{ ...mockDependent, id: "" },
					{ ...mockDependentNoName, id: "" },
				),
			).toBe(true);
		});
	});
});
