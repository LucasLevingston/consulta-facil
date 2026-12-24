import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AppointmentDashboardFilters } from "./AppointmentDashboardFilters";

vi.mock("lucide-react", () => ({
	Search: () => <div data-testid="search-icon" />,
}));

vi.mock("@/components/StatCard", () => ({
	StatCard: ({
		label,
		count,
		onClick,
		onActive,
		type,
	}: {
		label: string;
		count: number;
		onClick: () => void;
		onActive: boolean;
		type?: string;
	}) => (
		<button
			type="button"
			onClick={onClick}
			data-active={onActive}
			data-type={type}
		>
			{count} {label}
		</button>
	),
}));

describe("AppointmentDashboardFilters", () => {
	const mockCounts = {
		total: 15,
		confirmed: 8,
		pending: 3,
		canceled: 2,
		completed: 2,
	};

	it("renders all five status filter cards with counts", () => {
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus={null}
				search=""
				onStatusChange={vi.fn()}
				onSearchChange={vi.fn()}
			/>,
		);
		expect(screen.getByText(/15 Todas/)).toBeInTheDocument();
		expect(screen.getByText(/8 Confirmadas/)).toBeInTheDocument();
		expect(screen.getByText(/3 Pendentes/)).toBeInTheDocument();
		expect(screen.getByText(/2 Canceladas/)).toBeInTheDocument();
		expect(screen.getByText(/2 Concluídas/)).toBeInTheDocument();
	});

	it("displays the correct count for each status card", () => {
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus={null}
				search=""
				onStatusChange={vi.fn()}
				onSearchChange={vi.fn()}
			/>,
		);
		expect(screen.getByText(/15 Todas/)).toBeInTheDocument();
		expect(screen.getByText(/8 Confirmadas/)).toBeInTheDocument();
		expect(screen.getByText(/3 Pendentes/)).toBeInTheDocument();
	});

	it("calls onStatusChange with null when Todas card is clicked", async () => {
		const onStatusChange = vi.fn();
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus="CONFIRMED"
				search=""
				onStatusChange={onStatusChange}
				onSearchChange={vi.fn()}
			/>,
		);
		const todasButton = screen.getByRole("button", { name: /15 Todas/ });
		await userEvent.click(todasButton);
		expect(onStatusChange).toHaveBeenCalledWith(null);
	});

	it("calls onStatusChange with CONFIRMED status when Confirmadas clicked", async () => {
		const onStatusChange = vi.fn();
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus={null}
				search=""
				onStatusChange={onStatusChange}
				onSearchChange={vi.fn()}
			/>,
		);
		const confirmedButton = screen.getByRole("button", {
			name: /8 Confirmadas/,
		});
		await userEvent.click(confirmedButton);
		expect(onStatusChange).toHaveBeenCalledWith("CONFIRMED");
	});

	it("calls onStatusChange with PENDING status when Pendentes clicked", async () => {
		const onStatusChange = vi.fn();
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus={null}
				search=""
				onStatusChange={onStatusChange}
				onSearchChange={vi.fn()}
			/>,
		);
		const pendingButton = screen.getByRole("button", { name: /3 Pendentes/ });
		await userEvent.click(pendingButton);
		expect(onStatusChange).toHaveBeenCalledWith("PENDING");
	});

	it("calls onStatusChange with CANCELED status when Canceladas clicked", async () => {
		const onStatusChange = vi.fn();
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus={null}
				search=""
				onStatusChange={onStatusChange}
				onSearchChange={vi.fn()}
			/>,
		);
		const canceledButton = screen.getByRole("button", { name: /2 Canceladas/ });
		await userEvent.click(canceledButton);
		expect(onStatusChange).toHaveBeenCalledWith("CANCELED");
	});

	it("calls onStatusChange with COMPLETED status when Concluídas clicked", async () => {
		const onStatusChange = vi.fn();
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus={null}
				search=""
				onStatusChange={onStatusChange}
				onSearchChange={vi.fn()}
			/>,
		);
		const completedButton = screen.getByRole("button", {
			name: /2 Concluídas/,
		});
		await userEvent.click(completedButton);
		expect(onStatusChange).toHaveBeenCalledWith("COMPLETED");
	});

	it("renders search input with correct placeholder text", () => {
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus={null}
				search=""
				onStatusChange={vi.fn()}
				onSearchChange={vi.fn()}
			/>,
		);
		const input = screen.getByPlaceholderText(
			/Buscar por paciente, profissional, especialidade ou motivo/i,
		);
		expect(input).toBeInTheDocument();
	});

	it("calls onSearchChange with new value when search input changes", async () => {
		const onSearchChange = vi.fn();
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus={null}
				search=""
				onStatusChange={vi.fn()}
				onSearchChange={onSearchChange}
			/>,
		);
		const input = screen.getByPlaceholderText(
			/Buscar por paciente, profissional, especialidade ou motivo/i,
		);
		await userEvent.type(input, "João Silva");
		expect(onSearchChange).toHaveBeenCalled();
		expect(onSearchChange).toHaveBeenLastCalledWith("a");
	});

	it("displays current search value in input field", () => {
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus={null}
				search="Dr. Maria"
				onStatusChange={vi.fn()}
				onSearchChange={vi.fn()}
			/>,
		);
		const input = screen.getByPlaceholderText(
			/Buscar por paciente, profissional, especialidade ou motivo/i,
		) as HTMLInputElement;
		expect(input.value).toBe("Dr. Maria");
	});

	it("renders search icon", () => {
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus={null}
				search=""
				onStatusChange={vi.fn()}
				onSearchChange={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("search-icon")).toBeInTheDocument();
	});

	it("renders cards in responsive grid layout", () => {
		const { container } = render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus={null}
				search=""
				onStatusChange={vi.fn()}
				onSearchChange={vi.fn()}
			/>,
		);
		const grid = container.querySelector(".grid");
		expect(grid).toHaveClass("grid-cols-2", "sm:grid-cols-3", "lg:grid-cols-5");
	});

	it("displays active state correctly on selected status card", () => {
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus="CONFIRMED"
				search=""
				onStatusChange={vi.fn()}
				onSearchChange={vi.fn()}
			/>,
		);
		const confirmedCard = screen.getByRole("button", { name: /8 Confirmadas/ });
		expect(confirmedCard).toHaveAttribute("data-active", "true");
	});

	it("displays inactive state on non-selected status cards", () => {
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus="CONFIRMED"
				search=""
				onStatusChange={vi.fn()}
				onSearchChange={vi.fn()}
			/>,
		);
		const pendingCard = screen.getByRole("button", { name: /3 Pendentes/ });
		expect(pendingCard).toHaveAttribute("data-active", "false");
	});

	it("handles empty search input correctly", async () => {
		const onSearchChange = vi.fn();
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus={null}
				search="something"
				onStatusChange={vi.fn()}
				onSearchChange={onSearchChange}
			/>,
		);
		const input = screen.getByPlaceholderText(
			/Buscar por paciente, profissional, especialidade ou motivo/i,
		);
		await userEvent.clear(input);
		expect(onSearchChange).toHaveBeenCalledWith("");
	});

	it("renders all status types correctly with proper type attributes", () => {
		render(
			<AppointmentDashboardFilters
				counts={mockCounts}
				activeStatus={null}
				search=""
				onStatusChange={vi.fn()}
				onSearchChange={vi.fn()}
			/>,
		);
		const buttons = screen.getAllByRole("button");
		expect(buttons.length).toBe(5);
		expect(buttons[1]).toHaveAttribute("data-type", "CONFIRMED");
		expect(buttons[2]).toHaveAttribute("data-type", "PENDING");
		expect(buttons[3]).toHaveAttribute("data-type", "CANCELED");
		expect(buttons[4]).toHaveAttribute("data-type", "COMPLETED");
	});
});
