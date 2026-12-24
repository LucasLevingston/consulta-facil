import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./use-my-profile", () => ({
	useMyProfile: vi.fn(),
}));

vi.mock(
	"@/components/profile/profile-patient-medical-info",
	async (importOriginal) => {
		const actual =
			await importOriginal<
				typeof import("@/components/profile/profile-patient-medical-info")
			>();
		return {
			...actual,
			ProfilePatientMedicalInfo: ({
				patientProfile,
				isLoading,
			}: {
				patientProfile: unknown;
				isLoading: boolean;
			}) => (
				<div>
					<div>Loading: {isLoading ? "true" : "false"}</div>
					{patientProfile && <div>Profile data shown</div>}
					{!patientProfile && <div>No profile data</div>}
				</div>
			),
		};
	},
);

import { PatientMedicalSection } from "./patient-medical-section";
import { useMyProfile } from "./use-my-profile";

const mockUseMyProfile = vi.mocked(useMyProfile);

describe("PatientMedicalSection", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders without crashing", () => {
		mockUseMyProfile.mockReturnValue({
			data: undefined,
		} as never);

		const { container } = render(<PatientMedicalSection />);
		expect(container).toBeInTheDocument();
	});

	it("passes undefined data when no profile is loaded", () => {
		mockUseMyProfile.mockReturnValue({
			data: undefined,
		} as never);

		render(<PatientMedicalSection />);

		expect(screen.getByText("Loading: false")).toBeInTheDocument();
		expect(screen.getByText("No profile data")).toBeInTheDocument();
	});

	it("passes patient profile data to ProfilePatientMedicalInfo", () => {
		const mockProfile = {
			id: "patient-123",
			name: "John Doe",
			medicalHistory: "Hypertension",
		};

		mockUseMyProfile.mockReturnValue({
			data: mockProfile,
		} as never);

		render(<PatientMedicalSection />);

		expect(screen.getByText("Profile data shown")).toBeInTheDocument();
	});

	it("sets isLoading to false always", () => {
		mockUseMyProfile.mockReturnValue({
			data: { id: "1", name: "Test" },
		} as never);

		render(<PatientMedicalSection />);

		expect(screen.getByText("Loading: false")).toBeInTheDocument();
	});

	it("handles null profile gracefully", () => {
		mockUseMyProfile.mockReturnValue({
			data: null,
		} as never);

		const { container } = render(<PatientMedicalSection />);
		expect(container).toBeInTheDocument();
		expect(screen.getByText("Loading: false")).toBeInTheDocument();
	});

	it("displays profile section when data exists", () => {
		const mockProfile = { id: "123", name: "Maria Silva" };

		mockUseMyProfile.mockReturnValue({
			data: mockProfile,
		} as never);

		render(<PatientMedicalSection />);

		expect(screen.getByText("Profile data shown")).toBeInTheDocument();
		expect(screen.queryByText("No profile data")).not.toBeInTheDocument();
	});

	it("calls useMyProfile hook", () => {
		mockUseMyProfile.mockReturnValue({
			data: undefined,
		} as never);

		render(<PatientMedicalSection />);

		expect(mockUseMyProfile).toHaveBeenCalled();
	});
});
