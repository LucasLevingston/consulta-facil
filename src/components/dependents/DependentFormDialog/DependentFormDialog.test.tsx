import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		onClick,
		type,
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		onClick?: () => void;
		type?: "button" | "submit";
	}) => (
		<button type={type} disabled={disabled} onClick={onClick}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({
		children,
		open,
		onOpenChange: _,
	}: {
		children: React.ReactNode;
		open?: boolean;
		onOpenChange?: (open: boolean) => void;
	}) =>
		open && (
			<div data-testid="dialog" data-open={open}>
				{children}
			</div>
		),
	DialogContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	DialogHeader: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	DialogTitle: ({ children }: { children: React.ReactNode }) => (
		<h2>{children}</h2>
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock("./DependentFormFields", () => ({
	DependentFormFields: () => <div data-testid="dependent-fields" />,
}));

vi.mock("./use-dependent-form", () => ({
	useDependentForm: vi.fn(() => ({
		form: {
			control: {},
			handleSubmit:
				(fn: (data: unknown) => void) =>
				(e: { preventDefault: () => void }) => {
					e.preventDefault();
					fn({});
				},
		},
		isPending: false,
		onSubmit: vi.fn(),
	})),
}));

import type { DependentResponse } from "@/lib/schemas/dependent/dependent-response.schema";
import { DependentFormDialog } from "./DependentFormDialog";

describe("DependentFormDialog", () => {
	const mockOnClose = vi.fn();

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders dialog title 'Adicionar dependente' when not editing", () => {
		render(
			<DependentFormDialog open={true} onClose={mockOnClose} editing={null} />,
		);
		expect(screen.getByText("Adicionar dependente")).toBeInTheDocument();
	});

	it("renders dialog title 'Editar dependente' when editing is provided", () => {
		const editing = {
			id: "dep-1",
			name: "João",
			relationship: "filho",
			birthDate: "2020-01-15",
			cpf: null,
			rg: null,
			healthInsurance: null,
			healthInsuranceNumber: null,
		} as DependentResponse;

		render(
			<DependentFormDialog
				open={true}
				onClose={mockOnClose}
				editing={editing}
			/>,
		);
		expect(screen.getByText("Editar dependente")).toBeInTheDocument();
	});

	it("renders DependentFormFields component", () => {
		render(
			<DependentFormDialog open={true} onClose={mockOnClose} editing={null} />,
		);
		expect(screen.getByTestId("dependent-fields")).toBeInTheDocument();
	});

	it("renders Cancelar button and calls onClose when clicked", () => {
		render(
			<DependentFormDialog open={true} onClose={mockOnClose} editing={null} />,
		);

		const cancelButton = screen.getByRole("button", { name: "Cancelar" });
		expect(cancelButton).toBeInTheDocument();

		fireEvent.click(cancelButton);
		expect(mockOnClose).toHaveBeenCalledTimes(1);
	});

	it("renders Salvar button", () => {
		render(
			<DependentFormDialog open={true} onClose={mockOnClose} editing={null} />,
		);
		expect(screen.getByRole("button", { name: "Salvar" })).toBeInTheDocument();
	});
});
