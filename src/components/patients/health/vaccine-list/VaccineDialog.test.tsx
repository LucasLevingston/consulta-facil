import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("./use-add-vaccine");
vi.mock("./VaccineDialogForm", () => ({
	VaccineDialogForm: ({
		form: _form,
		isPending,
		onSubmit,
		onClose,
	}: {
		form: unknown;
		isPending: boolean;
		onSubmit: (data: unknown) => void;
		onClose: () => void;
	}) => (
		<div data-testid="vaccine-dialog-form">
			<button
				type="button"
				data-testid="submit-btn"
				onClick={() => onSubmit({ vaccineName: "COVID-19" })}
				disabled={isPending}
			>
				{isPending ? "Salvando..." : "Salvar"}
			</button>
			<button type="button" data-testid="cancel-btn" onClick={onClose}>
				Cancelar
			</button>
		</div>
	),
}));

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({
		open,
		onOpenChange: _onOpenChange,
		children,
	}: {
		open: boolean;
		onOpenChange: (open: boolean) => void;
		children: React.ReactNode;
	}) => (
		<div data-testid="dialog" style={{ display: open ? "block" : "none" }}>
			{children}
		</div>
	),
	DialogContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="dialog-content">{children}</div>
	),
	DialogHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="dialog-header">{children}</div>
	),
	DialogTitle: ({ children }: { children: React.ReactNode }) => (
		<h2 data-testid="dialog-title">{children}</h2>
	),
}));

import { toast } from "sonner";
import { beforeEach, describe, expect, it } from "vitest";
import { useAddVaccine } from "./use-add-vaccine";
import { VaccineDialog } from "./VaccineDialog";

const mockUseAddVaccine = vi.mocked(useAddVaccine);
const _mockToast = vi.mocked(toast);

describe("VaccineDialog", () => {
	const mockOnClose = vi.fn();
	const mockMutate = vi.fn();

	beforeEach(() => {
		vi.clearAllMocks();
		mockUseAddVaccine.mockReturnValue({
			mutate: mockMutate,
			isPending: false,
		} as never);
	});

	it("renders dialog with title when open is true", () => {
		render(<VaccineDialog open={true} onClose={mockOnClose} />);

		expect(screen.getByTestId("dialog")).toHaveStyle("display: block");
		expect(screen.getByTestId("dialog-title")).toHaveTextContent("Nova vacina");
	});

	it("hides dialog when open is false", () => {
		render(<VaccineDialog open={false} onClose={mockOnClose} />);

		expect(screen.getByTestId("dialog")).toHaveStyle("display: none");
	});

	it("renders VaccineDialogForm when dialog is open", () => {
		render(<VaccineDialog open={true} onClose={mockOnClose} />);

		expect(screen.getByTestId("vaccine-dialog-form")).toBeInTheDocument();
	});

	it("calls onClose when cancel button is clicked", async () => {
		render(<VaccineDialog open={true} onClose={mockOnClose} />);

		const cancelBtn = screen.getByTestId("cancel-btn");
		fireEvent.click(cancelBtn);

		expect(mockOnClose).toHaveBeenCalled();
	});

	it("shows loading state while vaccine is being added", () => {
		mockUseAddVaccine.mockReturnValue({
			mutate: mockMutate,
			isPending: true,
		} as never);

		render(<VaccineDialog open={true} onClose={mockOnClose} />);

		const submitBtn = screen.getByTestId("submit-btn");
		expect(submitBtn).toBeDisabled();
		expect(submitBtn).toHaveTextContent("Salvando...");
	});
});
