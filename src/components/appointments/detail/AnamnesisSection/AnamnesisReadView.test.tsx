import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AnamnesisReadView } from "./AnamnesisReadView";

const emptyAnamnesis = {
	chiefComplaint: undefined,
	currentMedications: undefined,
	allergies: undefined,
	medicalHistory: undefined,
	familyHistory: undefined,
	observations: undefined,
} as never;

describe("AnamnesisReadView", () => {
	it("renders empty state when no fields are filled", () => {
		render(<AnamnesisReadView anamnesis={emptyAnamnesis} />);
		expect(
			screen.getByText("Sem informações preenchidas."),
		).toBeInTheDocument();
	});

	it("renders filled field label and value", () => {
		render(
			<AnamnesisReadView
				anamnesis={
					{ ...emptyAnamnesis, chiefComplaint: "Dor de cabeça" } as never
				}
			/>,
		);
		expect(screen.getByText("Queixa principal")).toBeInTheDocument();
		expect(screen.getByText("Dor de cabeça")).toBeInTheDocument();
	});

	it("hides labels for empty fields", () => {
		render(
			<AnamnesisReadView
				anamnesis={
					{ ...emptyAnamnesis, chiefComplaint: "Dor" } as never
				}
			/>,
		);
		expect(screen.queryByText("Alergias")).not.toBeInTheDocument();
	});

	it("renders multiple filled fields", () => {
		render(
			<AnamnesisReadView
				anamnesis={
					{
						...emptyAnamnesis,
						chiefComplaint: "Febre",
						allergies: "Penicilina",
					} as never
				}
			/>,
		);
		expect(screen.getByText("Queixa principal")).toBeInTheDocument();
		expect(screen.getByText("Alergias")).toBeInTheDocument();
		expect(screen.getByText("Febre")).toBeInTheDocument();
		expect(screen.getByText("Penicilina")).toBeInTheDocument();
	});
});
