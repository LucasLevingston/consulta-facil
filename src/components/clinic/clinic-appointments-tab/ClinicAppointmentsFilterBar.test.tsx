import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ClinicAppointmentsFilterBar } from "./ClinicAppointmentsFilterBar";

vi.mock("@/components/ui/select", () => ({
	Select: ({ children }: any) => <div>{children}</div>,
	SelectTrigger: ({ children }: any) => <div>{children}</div>,
	SelectValue: ({ placeholder }: any) => <span>{placeholder}</span>,
	SelectContent: ({ children }: any) => <div>{children}</div>,
	SelectItem: ({ children, value }: any) => (
		<option value={value}>{children}</option>
	),
}));

const baseProps = {
	isManager: false,
	members: [],
	filterProfessionalId: "ALL",
	filterStatus: "ALL",
	filteredCount: 5,
	onProfessionalChange: vi.fn(),
	onStatusChange: vi.fn(),
};

describe("ClinicAppointmentsFilterBar", () => {
	it("renders consultation count", () => {
		render(<ClinicAppointmentsFilterBar {...baseProps} />);
		expect(screen.getByText("5 consultas")).toBeInTheDocument();
	});

	it("renders singular consulta for 1", () => {
		render(<ClinicAppointmentsFilterBar {...baseProps} filteredCount={1} />);
		expect(screen.getByText("1 consulta")).toBeInTheDocument();
	});

	it("hides professional filter when not manager", () => {
		render(<ClinicAppointmentsFilterBar {...baseProps} isManager={false} />);
		expect(
			screen.queryByText("Todos os profissionais"),
		).not.toBeInTheDocument();
	});

	it("shows professional filter when isManager", () => {
		render(<ClinicAppointmentsFilterBar {...baseProps} isManager={true} />);
		expect(
			screen.getAllByText("Todos os profissionais").length,
		).toBeGreaterThan(0);
	});

	it("renders status filter placeholder", () => {
		render(<ClinicAppointmentsFilterBar {...baseProps} />);
		expect(screen.getAllByText("Todos os status").length).toBeGreaterThan(0);
	});
});
