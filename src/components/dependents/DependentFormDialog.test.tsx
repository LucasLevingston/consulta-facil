import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DependentFormDialog } from "./DependentFormDialog";

const mockUseDependentForm = vi.hoisted(() => vi.fn());

vi.mock("./DependentFormDialog/use-dependent-form", () => ({
	useDependentForm: mockUseDependentForm,
}));

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({ children, open }: Record<string, unknown>) => (
		<div data-testid="dialog" data-open={open}>
			{open && children}
		</div>
	),
	DialogContent: ({ children }: Record<string, unknown>) => (
		<div data-testid="dialog-content">{children}</div>
	),
	DialogHeader: ({ children }: Record<string, unknown>) => (
		<div data-testid="dialog-header">{children}</div>
	),
	DialogTitle: ({ children }: Record<string, unknown>) => (
		<h2 data-testid="dialog-title">{children}</h2>
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: Record<string, unknown>) => <div>{children}</div>,
}));

vi.mock("./DependentFormDialog/DependentFormFields", () => ({
	DependentFormFields: () => <div data-testid="dependent-form-fields" />,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({ children, onClick, type, disabled }: Record<string, unknown>) => (
		<button
			type={type as string}
			onClick={onClick}
			disabled={disabled as boolean}
			data-testid={`button-${String(children).toLowerCase()}`}
		>
			{children}
		</button>
	),
}));

describe("DependentFormDialog", () => {
	const mockOnClose = vi.fn();

	beforeEach(() => {
		mockUseDependentForm.mockReturnValue({
			form: {
				control: {},
				handleSubmit: (cb: (data: unknown) => void) => (e: Event) => {
					e.preventDefault();
					cb({});
				},
			},
			onSubmit: vi.fn(),
			isPending: false,
		});
		vi.clearAllMocks();
	});

	it("renders dialog when open is true", () => {
		render(
			<DependentFormDialog open={true} onClose={mockOnClose} editing={false} />,
		);
		expect(screen.getByTestId("dialog-content")).toBeInTheDocument();
	});

	it("displays add title when editing is false", () => {
		render(
			<DependentFormDialog open={true} onClose={mockOnClose} editing={false} />,
		);
		expect(screen.getByText("Adicionar dependente")).toBeInTheDocument();
	});

	it("displays edit title when editing is true", () => {
		render(
			<DependentFormDialog open={true} onClose={mockOnClose} editing={true} />,
		);
		expect(screen.getByText("Editar dependente")).toBeInTheDocument();
	});

	it("renders DependentFormFields component", () => {
		render(
			<DependentFormDialog open={true} onClose={mockOnClose} editing={false} />,
		);
		expect(screen.getByTestId("dependent-form-fields")).toBeInTheDocument();
	});

	it("renders cancel button", () => {
		render(
			<DependentFormDialog open={true} onClose={mockOnClose} editing={false} />,
		);
		expect(
			screen.getByRole("button", { name: /Cancelar/i }),
		).toBeInTheDocument();
	});

	it("renders save button with default label", () => {
		render(
			<DependentFormDialog open={true} onClose={mockOnClose} editing={false} />,
		);
		expect(screen.getByRole("button", { name: /Salvar/i })).toBeInTheDocument();
	});

	it("displays loading state on button when isPending is true", () => {
		mockUseDependentForm.mockReturnValue({
			form: {
				control: {},
				handleSubmit: (cb: (data: unknown) => void) => (e: Event) => {
					e.preventDefault();
					cb({});
				},
			},
			onSubmit: vi.fn(),
			isPending: true,
		});

		render(
			<DependentFormDialog open={true} onClose={mockOnClose} editing={false} />,
		);
		expect(
			screen.getByRole("button", { name: /Salvando/i }),
		).toBeInTheDocument();
	});

	it("disables save button when isPending is true", () => {
		mockUseDependentForm.mockReturnValue({
			form: {
				control: {},
				handleSubmit: (cb: (data: unknown) => void) => (e: Event) => {
					e.preventDefault();
					cb({});
				},
			},
			onSubmit: vi.fn(),
			isPending: true,
		});

		render(
			<DependentFormDialog open={true} onClose={mockOnClose} editing={false} />,
		);
		const saveButton = screen.getByRole("button", { name: /Salvando/i });
		expect(saveButton).toBeDisabled();
	});
});
