import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Clock: () => null,
	DollarSign: () => null,
	Edit2: () => null,
	Trash2: () => null,
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("@/components/ui/badge", () => ({
	Badge: ({ children }: { children: React.ReactNode }) => (
		<span data-testid="badge">{children}</span>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		disabled,
		...props
	}: {
		children: React.ReactNode;
		onClick?: () => unknown;
		disabled?: boolean;
	} & Record<string, unknown>) => (
		<button onClick={onClick} disabled={disabled} {...props} type="button">
			{children}
		</button>
	),
}));

vi.mock("@/utils/format-brl", () => ({
	formatBRL: (value: number) => `R$ ${value.toFixed(2)}`,
}));

vi.mock("./use-deactivate-service", () => ({
	useDeactivateService: () => ({
		mutateAsync: vi.fn().mockResolvedValue(undefined),
		isPending: false,
	}),
}));

import type { ProfessionalService } from "@/features/services";
import { ServiceRow } from "./ServiceRow";

describe("ServiceRow", () => {
	const baseService: ProfessionalService = {
		id: "service-1",
		name: "Consulta Presencial",
		description: "Consulta médica presencial padrão",
		price: 150,
		durationMinutes: 30,
		requiresConsultation: false,
	};

	it("renders service name", () => {
		const mockOnEdit = vi.fn();
		render(<ServiceRow service={baseService} onEdit={mockOnEdit} />);
		expect(screen.getByText("Consulta Presencial")).toBeInTheDocument();
	});

	it("renders service description", () => {
		const mockOnEdit = vi.fn();
		render(<ServiceRow service={baseService} onEdit={mockOnEdit} />);
		expect(
			screen.getByText("Consulta médica presencial padrão"),
		).toBeInTheDocument();
	});

	it("renders formatted price and duration", () => {
		const mockOnEdit = vi.fn();
		render(<ServiceRow service={baseService} onEdit={mockOnEdit} />);
		expect(screen.getByText("R$ 150.00")).toBeInTheDocument();
		expect(screen.getByText("30 min")).toBeInTheDocument();
	});

	it("renders requiresConsultation badge when true", () => {
		const mockOnEdit = vi.fn();
		const serviceWithRequirement: ProfessionalService = {
			...baseService,
			requiresConsultation: true,
		};
		render(<ServiceRow service={serviceWithRequirement} onEdit={mockOnEdit} />);
		expect(screen.getByText("Requer consulta")).toBeInTheDocument();
	});

	it("calls onEdit when edit button clicked", async () => {
		const mockOnEdit = vi.fn();
		render(<ServiceRow service={baseService} onEdit={mockOnEdit} />);
		const buttons = screen.getAllByRole("button");
		const editButton = buttons[0];
		await userEvent.click(editButton);
		expect(mockOnEdit).toHaveBeenCalled();
	});
});
