import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: ({ label }: { label: string }) => <div>{label}</div>,
	FormFieldType: { CHECKBOX: "CHECKBOX" },
}));

import { PatientConsentSection } from "./PatientConsentSection";

describe("PatientConsentSection", () => {
	it("renders heading", () => {
		render(<PatientConsentSection form={{} as any} />);
		expect(
			screen.getByText("Consentimento e Privacidade"),
		).toBeInTheDocument();
	});

	it("renders treatment consent label", () => {
		render(<PatientConsentSection form={{} as any} />);
		expect(
			screen.getByText(
				"Eu consinto em receber tratamento para minha condição de saúde.",
			),
		).toBeInTheDocument();
	});

	it("renders disclosure consent label", () => {
		render(<PatientConsentSection form={{} as any} />);
		expect(
			screen.getByText(
				/Eu consinto com o uso e divulgação/i,
			),
		).toBeInTheDocument();
	});

	it("renders privacy consent label", () => {
		render(<PatientConsentSection form={{} as any} />);
		expect(
			screen.getByText(/Eu reconheço que revisei/i),
		).toBeInTheDocument();
	});
});
