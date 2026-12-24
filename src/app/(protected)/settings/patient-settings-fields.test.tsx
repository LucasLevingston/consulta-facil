import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));
vi.mock("@/components/forms/PatientDetails/PatientDetailsForm", () => ({
	default: ({ userId, userEmail, type }: never) => (
		<div data-testid="patient-details-form">
			<span>{userId}</span>
			<span>{userEmail}</span>
			<span>{type}</span>
		</div>
	),
}));
vi.mock("@/components/patients/health/document-photo-grid", () => ({
	DocumentPhotoGrid: () => (
		<div data-testid="document-photo-grid">Document Grid</div>
	),
}));
vi.mock("@/components/patients/health/emergency-contact-list", () => ({
	EmergencyContactList: () => (
		<div data-testid="emergency-contact-list">Emergency Contacts</div>
	),
}));
vi.mock("@/components/patients/health/medical-health-form", () => ({
	MedicalHealthForm: ({ userId }: { userId: string }) => (
		<div data-testid="medical-health-form">Medical Health for {userId}</div>
	),
}));
vi.mock("@/components/patients/health/vaccine-list", () => ({
	VaccineList: () => <div data-testid="vaccine-list">Vaccines</div>,
}));

import { PatientSettingsFields } from "./patient-settings-fields";

describe("PatientSettingsFields", () => {
	it("renders patient details form with userId and email", () => {
		render(
			<PatientSettingsFields
				userId="patient-123"
				userEmail="patient@example.com"
			/>,
		);

		expect(screen.getByTestId("patient-details-form")).toBeInTheDocument();
		expect(screen.getByText("patient-123")).toBeInTheDocument();
		expect(screen.getByText("patient@example.com")).toBeInTheDocument();
		expect(screen.getByText("edit")).toBeInTheDocument();
	});

	it("renders medical health form when userId is provided", () => {
		render(
			<PatientSettingsFields
				userId="patient-456"
				userEmail="test@example.com"
			/>,
		);

		expect(screen.getByTestId("medical-health-form")).toBeInTheDocument();
		expect(
			screen.getByText("Medical Health for patient-456"),
		).toBeInTheDocument();
	});

	it("does not render medical health form when userId is empty", () => {
		render(<PatientSettingsFields userId="" userEmail="test@example.com" />);

		expect(screen.queryByTestId("medical-health-form")).not.toBeInTheDocument();
	});

	it("renders suspense boundary with health components inside", () => {
		render(
			<PatientSettingsFields
				userId="patient-789"
				userEmail="user@example.com"
			/>,
		);

		const suspenseBoundary = screen.getByTestId("suspense-boundary");
		expect(suspenseBoundary).toBeInTheDocument();
		expect(suspenseBoundary).toContainElement(
			screen.getByTestId("emergency-contact-list"),
		);
		expect(suspenseBoundary).toContainElement(
			screen.getByTestId("vaccine-list"),
		);
		expect(suspenseBoundary).toContainElement(
			screen.getByTestId("document-photo-grid"),
		);
	});

	it("renders all health-related components inside suspense boundary", () => {
		render(
			<PatientSettingsFields
				userId="patient-101"
				userEmail="email@example.com"
			/>,
		);

		expect(screen.getByTestId("emergency-contact-list")).toBeInTheDocument();
		expect(screen.getByTestId("vaccine-list")).toBeInTheDocument();
		expect(screen.getByTestId("document-photo-grid")).toBeInTheDocument();
		expect(screen.getByText("Emergency Contacts")).toBeInTheDocument();
		expect(screen.getByText("Vaccines")).toBeInTheDocument();
		expect(screen.getByText("Document Grid")).toBeInTheDocument();
	});

	it("passes correct email to form", () => {
		render(
			<PatientSettingsFields
				userId="user-999"
				userEmail="special@domain.com"
			/>,
		);

		expect(screen.getByText("special@domain.com")).toBeInTheDocument();
	});

	it("renders form with edit type for all users", () => {
		render(
			<PatientSettingsFields userId="any-user-id" userEmail="any@email.com" />,
		);

		expect(screen.getByText("edit")).toBeInTheDocument();
	});

	it("maintains suspense boundary wrapper structure", () => {
		const { container } = render(
			<PatientSettingsFields userId="test-user" userEmail="test@example.com" />,
		);

		const suspenseBoundary = container.querySelector(
			'[data-testid="suspense-boundary"]',
		);
		expect(suspenseBoundary).toBeInTheDocument();
		expect(suspenseBoundary?.children.length).toBeGreaterThan(0);
	});
});
