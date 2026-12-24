import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/clinic/hooks", () => ({
	useMyClinic: vi.fn(),
}));

vi.mock("../../forms/ClinicForm", () => ({
	ClinicForm: ({ clinic }: unknown) => (
		<div data-testid="clinic-form">
			{clinic ? "ClinicForm with clinic" : "ClinicForm without clinic"}
		</div>
	),
}));

vi.mock("./ClinicWorkingHoursSection", () => ({
	ClinicWorkingHoursSection: ({ clinicId }: unknown) => (
		<div data-testid="working-hours">Working hours for {clinicId}</div>
	),
}));

vi.mock("./ReceptionistsSection", () => ({
	ReceptionistsSection: ({ clinicId }: unknown) => (
		<div data-testid="receptionists">Receptionists for {clinicId}</div>
	),
}));

import { useMyClinic } from "@/components/clinic/hooks";
import { MyClinicContent } from "./MyClinicContent";

const mockUseMyClinic = vi.mocked(useMyClinic);

describe("MyClinicContent", () => {
	it("renders ClinicForm with no clinic when list is empty", () => {
		mockUseMyClinic.mockReturnValue({ data: [] } as never);
		render(<MyClinicContent />);
		expect(screen.getByTestId("clinic-form")).toBeInTheDocument();
		expect(screen.getByText("ClinicForm without clinic")).toBeInTheDocument();
	});

	it("renders ClinicForm with existing clinic", () => {
		mockUseMyClinic.mockReturnValue({
			data: [{ id: "clinic-1", name: "Test Clinic" }],
		} as never);
		render(<MyClinicContent />);
		expect(screen.getByTestId("clinic-form")).toBeInTheDocument();
		expect(screen.getByText("ClinicForm with clinic")).toBeInTheDocument();
	});

	it("renders ClinicWorkingHoursSection when clinic exists", () => {
		mockUseMyClinic.mockReturnValue({
			data: [{ id: "clinic-123", name: "Test Clinic" }],
		} as never);
		render(<MyClinicContent />);
		expect(screen.getByTestId("working-hours")).toBeInTheDocument();
		expect(
			screen.getByText("Working hours for clinic-123"),
		).toBeInTheDocument();
	});

	it("does not render ClinicWorkingHoursSection when no clinic exists", () => {
		mockUseMyClinic.mockReturnValue({ data: [] } as never);
		render(<MyClinicContent />);
		expect(screen.queryByTestId("working-hours")).not.toBeInTheDocument();
	});

	it("renders ReceptionistsSection when clinic exists", () => {
		mockUseMyClinic.mockReturnValue({
			data: [{ id: "clinic-456", name: "Test Clinic" }],
		} as never);
		render(<MyClinicContent />);
		expect(screen.getByTestId("receptionists")).toBeInTheDocument();
		expect(
			screen.getByText("Receptionists for clinic-456"),
		).toBeInTheDocument();
	});
});
