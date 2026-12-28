import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/features/patients", () => ({
	PatientFormValidation: { _def: {} },
}));
vi.mock("@/components/forms/PatientDetails/use-update-my-profile", () => ({
	useUpdateMyProfile: vi.fn(() => ({ mutateAsync: vi.fn(), isPending: false })),
}));
vi.mock("@hookform/resolvers/zod", () => ({
	zodResolver: vi.fn(() => vi.fn()),
}));
vi.mock("next/navigation", () => ({
	useRouter: vi.fn(() => ({ push: vi.fn() })),
}));
vi.mock("sonner", () => ({ toast: { success: vi.fn() } }));
vi.mock("react-datepicker/dist/react-datepicker.css", () => ({}));
vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
vi.mock("@/components/forms/PatientDetails/PatientPersonalSection", () => ({
	PatientPersonalSection: () => <div>personal-section</div>,
}));
vi.mock("@/components/forms/PatientDetails/PatientMedicalSection", () => ({
	PatientMedicalSection: () => <div>medical-section</div>,
}));
vi.mock(
	"@/components/forms/PatientDetails/PatientIdentificationSection",
	() => ({
		PatientIdentificationSection: () => <div>identification-section</div>,
	}),
);
vi.mock("@/components/forms/PatientDetails/PatientConsentSection", () => ({
	PatientConsentSection: () => <div>consent-section</div>,
}));
vi.mock("@/components/custom/forms-components/custom-submit-button", () => ({
	CustomSubmitButton: ({ children }: { children: React.ReactNode }) => (
		<button type="submit">{children}</button>
	),
}));

vi.mock("@/components/forms/PatientDetails/use-prefill-patient-form", () => ({
	usePrefillPatientForm: vi.fn(),
}));

import PatientDetailsForm from "./PatientDetailsForm";

const defaultData = { name: "Test", email: "test@test.com" };

describe("PatientDetailsForm render", () => {
	it("renders personal and medical sections", () => {
		render(
			<PatientDetailsForm
				userId="u-1"
				userEmail="test@test.com"
				type="edit"
				defaultData={defaultData as never}
			/>,
		);
		expect(screen.getByText("personal-section")).toBeInTheDocument();
		expect(screen.getByText("medical-section")).toBeInTheDocument();
	});

	it("renders Salvar button for edit type", () => {
		render(
			<PatientDetailsForm
				userId="u-1"
				userEmail="test@test.com"
				type="edit"
				defaultData={defaultData as never}
			/>,
		);
		expect(screen.getByText("Salvar")).toBeInTheDocument();
	});
});

describe("PatientDetailsForm create type", () => {
	it("renders 'Enviar e Continuar' for create type", () => {
		render(
			<PatientDetailsForm
				userId="u-1"
				userEmail="test@test.com"
				type="create"
				defaultData={defaultData as never}
			/>,
		);
		expect(screen.getByText("Enviar e Continuar")).toBeInTheDocument();
	});

	it("renders identification and consent sections for create type", () => {
		render(
			<PatientDetailsForm
				userId="u-1"
				userEmail="test@test.com"
				type="create"
				defaultData={defaultData as never}
			/>,
		);
		expect(screen.getByText("identification-section")).toBeInTheDocument();
		expect(screen.getByText("consent-section")).toBeInTheDocument();
	});

	it("hides identification and consent sections for edit type", () => {
		render(
			<PatientDetailsForm
				userId="u-1"
				userEmail="test@test.com"
				type="edit"
				defaultData={defaultData as never}
			/>,
		);
		expect(
			screen.queryByText("identification-section"),
		).not.toBeInTheDocument();
		expect(screen.queryByText("consent-section")).not.toBeInTheDocument();
	});
});
