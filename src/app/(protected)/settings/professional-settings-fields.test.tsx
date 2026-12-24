import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { ProfessionalResponse } from "@/features/professionals";

vi.mock(
	"@/components/forms/ProfessionalDetails/ProfessionalDetailsForm",
	() => ({
		default: ({ userId, userEmail, type }: never) => (
			<div data-testid="professional-details-form">
				<span>{userId}</span>
				<span>{userEmail}</span>
				<span>{type}</span>
			</div>
		),
	}),
);
vi.mock("@/components/professionals/address-form", () => ({
	AddressForm: ({ professional }: { professional: ProfessionalResponse }) => (
		<div data-testid="address-form">Address for {professional.id}</div>
	),
}));
vi.mock("@/components/professionals/bio-form", () => ({
	BioForm: ({ professional }: { professional: ProfessionalResponse }) => (
		<div data-testid="bio-form">Bio for {professional.id}</div>
	),
}));
vi.mock("@/components/professionals/certificate-list", () => ({
	CertificateList: ({
		professional,
	}: {
		professional: ProfessionalResponse;
	}) => (
		<div data-testid="certificate-list">Certificates for {professional.id}</div>
	),
}));
vi.mock("@/components/professionals/council-form", () => ({
	CouncilForm: ({ professional }: { professional: ProfessionalResponse }) => (
		<div data-testid="council-form">Council for {professional.id}</div>
	),
}));
vi.mock("@/components/professionals/education-list", () => ({
	EducationList: ({ professional }: { professional: ProfessionalResponse }) => (
		<div data-testid="education-list">Education for {professional.id}</div>
	),
}));
vi.mock("@/components/professionals/experience-list", () => ({
	ExperienceList: ({
		professional,
	}: {
		professional: ProfessionalResponse;
	}) => (
		<div data-testid="experience-list">Experience for {professional.id}</div>
	),
}));
vi.mock("@/components/professionals/social-links-form", () => ({
	SocialLinksForm: ({
		professional,
	}: {
		professional: ProfessionalResponse;
	}) => <div data-testid="social-links-form">Social for {professional.id}</div>,
}));

import { ProfessionalSettingsFields } from "./professional-settings-fields";

const mockProfile: ProfessionalResponse = {
	id: "prof-123",
	name: "Dr. Smith",
	crm: "CRM123",
	bio: "Professional bio",
	avatar: null,
	specialties: [],
	ratings: { average: 4.5, total: 10 },
};

describe("ProfessionalSettingsFields", () => {
	it("renders professional details form with userId and email", () => {
		render(
			<ProfessionalSettingsFields
				userId="user-456"
				userEmail="prof@example.com"
				profile={mockProfile}
			/>,
		);

		expect(screen.getByTestId("professional-details-form")).toBeInTheDocument();
		expect(screen.getByText("user-456")).toBeInTheDocument();
		expect(screen.getByText("prof@example.com")).toBeInTheDocument();
		expect(screen.getByText("edit")).toBeInTheDocument();
	});

	it("renders all professional forms when profile is provided", () => {
		render(
			<ProfessionalSettingsFields
				userId="user-123"
				userEmail="email@example.com"
				profile={mockProfile}
			/>,
		);

		expect(screen.getByTestId("bio-form")).toBeInTheDocument();
		expect(screen.getByTestId("social-links-form")).toBeInTheDocument();
		expect(screen.getByTestId("council-form")).toBeInTheDocument();
		expect(screen.getByTestId("address-form")).toBeInTheDocument();
		expect(screen.getByTestId("education-list")).toBeInTheDocument();
		expect(screen.getByTestId("experience-list")).toBeInTheDocument();
		expect(screen.getByTestId("certificate-list")).toBeInTheDocument();
	});

	it("does not render profile forms when profile is undefined", () => {
		render(
			<ProfessionalSettingsFields
				userId="user-789"
				userEmail="email@example.com"
				profile={undefined}
			/>,
		);

		expect(screen.queryByTestId("bio-form")).not.toBeInTheDocument();
		expect(screen.queryByTestId("social-links-form")).not.toBeInTheDocument();
		expect(screen.queryByTestId("council-form")).not.toBeInTheDocument();
		expect(screen.queryByTestId("address-form")).not.toBeInTheDocument();
		expect(screen.queryByTestId("education-list")).not.toBeInTheDocument();
		expect(screen.queryByTestId("experience-list")).not.toBeInTheDocument();
		expect(screen.queryByTestId("certificate-list")).not.toBeInTheDocument();
	});

	it("passes profile to all conditional components", () => {
		render(
			<ProfessionalSettingsFields
				userId="user-101"
				userEmail="test@example.com"
				profile={mockProfile}
			/>,
		);

		expect(screen.getByText("Bio for prof-123")).toBeInTheDocument();
		expect(screen.getByText("Social for prof-123")).toBeInTheDocument();
		expect(screen.getByText("Council for prof-123")).toBeInTheDocument();
		expect(screen.getByText("Address for prof-123")).toBeInTheDocument();
		expect(screen.getByText("Education for prof-123")).toBeInTheDocument();
		expect(screen.getByText("Experience for prof-123")).toBeInTheDocument();
		expect(screen.getByText("Certificates for prof-123")).toBeInTheDocument();
	});

	it("renders details form even when profile is undefined", () => {
		render(
			<ProfessionalSettingsFields
				userId="user-999"
				userEmail="admin@example.com"
				profile={undefined}
			/>,
		);

		expect(screen.getByTestId("professional-details-form")).toBeInTheDocument();
	});

	it("maintains correct form type for all variations", () => {
		render(
			<ProfessionalSettingsFields
				userId="any-user"
				userEmail="any@email.com"
				profile={mockProfile}
			/>,
		);

		expect(screen.getByText("edit")).toBeInTheDocument();
	});

	it("renders profile forms conditionally based on profile existence", () => {
		const { rerender } = render(
			<ProfessionalSettingsFields
				userId="user-555"
				userEmail="email@example.com"
				profile={undefined}
			/>,
		);

		expect(screen.queryByTestId("bio-form")).not.toBeInTheDocument();

		rerender(
			<ProfessionalSettingsFields
				userId="user-555"
				userEmail="email@example.com"
				profile={mockProfile}
			/>,
		);

		expect(screen.getByTestId("bio-form")).toBeInTheDocument();
	});
});
