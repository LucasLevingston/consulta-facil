import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockUsePermission = vi.hoisted(() => vi.fn());

vi.mock("@/components/auth/hooks", () => ({
	usePermission: mockUsePermission,
}));

vi.mock("@/components/custom/page-header", () => ({
	default: ({
		title,
		description,
		icon,
	}: {
		title: string;
		description: string;
		icon?: React.ReactNode;
	}) => (
		<div>
			<h1>{title}</h1>
			<p>{description}</p>
			{icon && <div data-testid="page-icon">Icon</div>}
		</div>
	),
}));

vi.mock("@/components/procedure-requests/procedure-requests-content", () => ({
	ProcedureRequestsContent: ({
		isProfessional,
	}: {
		isProfessional: boolean;
	}) => (
		<div data-testid="procedure-requests-content">
			{isProfessional ? "Professional View" : "Patient View"}
		</div>
	),
}));

import { ProcedureRequestsView } from "./procedure-requests-view";

describe("ProcedureRequestsView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders page title", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn().mockReturnValue(false),
		});

		render(<ProcedureRequestsView />);

		expect(
			screen.getByText("Solicitações de Procedimento"),
		).toBeInTheDocument();
	});

	it("renders professional description when user can manage procedures", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn().mockReturnValue(true),
		});

		render(<ProcedureRequestsView />);

		expect(
			screen.getByText(
				"Gerencie solicitações de procedimentos para seus pacientes.",
			),
		).toBeInTheDocument();
	});

	it("renders patient description when user cannot manage procedures", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn().mockReturnValue(false),
		});

		render(<ProcedureRequestsView />);

		expect(
			screen.getByText(
				"Veja e agende os procedimentos solicitados pelo seu profissional.",
			),
		).toBeInTheDocument();
	});

	it("passes isProfessional true to content component when user has permission", () => {
		const canMock = vi.fn().mockReturnValue(true);
		mockUsePermission.mockReturnValue({ can: canMock });

		render(<ProcedureRequestsView />);

		expect(canMock).toHaveBeenCalledWith("procedure:manage");
		expect(screen.getByText("Professional View")).toBeInTheDocument();
	});

	it("passes isProfessional false to content component when user lacks permission", () => {
		const canMock = vi.fn().mockReturnValue(false);
		mockUsePermission.mockReturnValue({ can: canMock });

		render(<ProcedureRequestsView />);

		expect(canMock).toHaveBeenCalledWith("procedure:manage");
		expect(screen.getByText("Patient View")).toBeInTheDocument();
	});

	it("renders page icon", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn().mockReturnValue(false),
		});

		render(<ProcedureRequestsView />);

		expect(screen.getByTestId("page-icon")).toBeInTheDocument();
	});

	it("renders procedure requests content component", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn().mockReturnValue(false),
		});

		render(<ProcedureRequestsView />);

		expect(
			screen.getByTestId("procedure-requests-content"),
		).toBeInTheDocument();
	});

	it("applies correct spacing classes to container", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn().mockReturnValue(false),
		});

		const { container } = render(<ProcedureRequestsView />);

		const wrapper = container.querySelector(".space-y-6");
		expect(wrapper).toBeInTheDocument();
	});

	it("checks permission with correct key for professional role", () => {
		const canMock = vi.fn().mockReturnValue(true);
		mockUsePermission.mockReturnValue({ can: canMock });

		render(<ProcedureRequestsView />);

		expect(canMock).toHaveBeenCalledWith("procedure:manage");
		expect(canMock).toHaveBeenCalledTimes(1);
	});

	it("renders both header and content in correct order", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn().mockReturnValue(false),
		});

		const { container } = render(<ProcedureRequestsView />);

		const title = screen.getByText("Solicitações de Procedimento");
		const content = screen.getByTestId("procedure-requests-content");
		const titleParent = title.parentElement;

		expect(titleParent).toBeTruthy();
		if (titleParent) {
			expect(container.querySelector(".space-y-6")).toContainElement(
				titleParent,
			);
		}
		expect(container.querySelector(".space-y-6")).toContainElement(content);
	});

	it("re-renders with updated permission state", () => {
		const canMock = vi.fn().mockReturnValue(false);
		mockUsePermission.mockReturnValue({ can: canMock });

		const { rerender } = render(<ProcedureRequestsView />);

		expect(screen.getByText("Patient View")).toBeInTheDocument();

		canMock.mockReturnValue(true);
		rerender(<ProcedureRequestsView />);

		expect(screen.getByText("Professional View")).toBeInTheDocument();
	});

	it("displays correct description for professional user", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn().mockReturnValue(true),
		});

		render(<ProcedureRequestsView />);

		const description = screen.getByText(
			"Gerencie solicitações de procedimentos para seus pacientes.",
		);
		expect(description).toBeInTheDocument();
	});

	it("displays correct description for patient user", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn().mockReturnValue(false),
		});

		render(<ProcedureRequestsView />);

		const description = screen.getByText(
			"Veja e agende os procedimentos solicitados pelo seu profissional.",
		);
		expect(description).toBeInTheDocument();
	});
});
