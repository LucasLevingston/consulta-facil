import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	AlertCircle: () => null,
	FileText: () => null,
	Pill: () => null,
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h2>{children}</h2>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
}));

vi.mock("@/components/ui/separator", () => ({
	Separator: () => <hr data-testid="separator" />,
}));

vi.mock("./MedicalConsentBadges", () => ({
	MedicalConsentBadges: () => (
		<div data-testid="consent-badges">Consent Badges</div>
	),
}));

import type { MedicalRecord } from "@/features/patients";
import { PatientMedicalRecord } from "./PatientMedicalRecord";

describe("PatientMedicalRecord", () => {
	const baseMedicalRecord: MedicalRecord = {
		allergies: "Penicilina",
		currentMedication: "Dipirona 500mg",
		pastMedicalHistory: "Cirurgia de apêndice em 2020",
		familyMedicalHistory: "Hipertensão na família",
		privacyConsent: true,
		treatmentConsent: true,
		disclosureConsent: false,
	};

	it("renders the medical record card", () => {
		render(<PatientMedicalRecord medicalRecord={baseMedicalRecord} />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});

	it("renders the title with FileText icon text", () => {
		render(<PatientMedicalRecord medicalRecord={baseMedicalRecord} />);
		expect(screen.getByText("Prontuário médico")).toBeInTheDocument();
	});

	it("renders allergies section when present", () => {
		render(<PatientMedicalRecord medicalRecord={baseMedicalRecord} />);
		expect(screen.getByText("Alergias")).toBeInTheDocument();
		expect(screen.getByText("Penicilina")).toBeInTheDocument();
	});

	it("renders current medication section when present", () => {
		render(<PatientMedicalRecord medicalRecord={baseMedicalRecord} />);
		expect(screen.getByText("Medicação atual")).toBeInTheDocument();
		expect(screen.getByText("Dipirona 500mg")).toBeInTheDocument();
	});

	it("renders past medical history and family history sections", () => {
		render(<PatientMedicalRecord medicalRecord={baseMedicalRecord} />);
		expect(screen.getByText("Histórico médico")).toBeInTheDocument();
		expect(
			screen.getByText("Cirurgia de apêndice em 2020"),
		).toBeInTheDocument();
		expect(screen.getByText("Histórico familiar")).toBeInTheDocument();
		expect(screen.getByText("Hipertensão na família")).toBeInTheDocument();
	});
});
