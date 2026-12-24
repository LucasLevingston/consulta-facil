import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		onClick,
		disabled,
		children,
		type,
		...props
	}: {
		onClick?: () => void;
		disabled?: boolean;
		children: React.ReactNode;
		type?: string;
		[key: string]: unknown;
	}) => (
		<button
			type={type || "button"}
			onClick={onClick}
			disabled={disabled}
			{...props}
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({
		children,
		open,
		onOpenChange,
	}: {
		children: React.ReactNode;
		open?: boolean;
		onOpenChange?: (v: boolean) => void;
	}) => (
		<div data-testid="dialog" data-open={open} data-open-change={onOpenChange}>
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

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form">{children}</div>
	),
}));

vi.mock("./DependentFormFields", () => ({
	DependentFormFields: () => <div data-testid="dependent-form-fields" />,
}));

vi.mock("./use-dependent-form", () => ({
	useDependentForm: vi.fn(),
}));

import { DependentFormDialog } from "./DependentFormDialog";
import { useDependentForm } from "./use-dependent-form";

const mockUseDependentForm = vi.mocked(useDependentForm);

describe("DependentFormDialog", () => {
	const mockForm = {
		control: {},
		handleSubmit: (fn: (...args: never) => unknown) => (_e?: React.FormEvent) =>
			fn({}),
	};

	beforeEach(() => {
		mockUseDependentForm.mockReturnValue({
			form: mockForm as never,
			onSubmit: vi.fn(),
			isPending: false,
		});
	});

	it("renders dialog when open is true", () => {
		render(
			<DependentFormDialog open={true} onClose={vi.fn()} editing={false} />,
		);

		expect(screen.getByTestId("dialog")).toBeInTheDocument();
		expect(screen.getByTestId("dialog-content")).toBeInTheDocument();
	});

	it("displays add title when not editing", () => {
		render(
			<DependentFormDialog open={true} onClose={vi.fn()} editing={false} />,
		);

		expect(screen.getByText("Adicionar dependente")).toBeInTheDocument();
	});

	it("displays edit title when editing", () => {
		render(
			<DependentFormDialog open={true} onClose={vi.fn()} editing={true} />,
		);

		expect(screen.getByText("Editar dependente")).toBeInTheDocument();
	});

	it("renders form fields", () => {
		render(
			<DependentFormDialog open={true} onClose={vi.fn()} editing={false} />,
		);

		expect(screen.getByTestId("dependent-form-fields")).toBeInTheDocument();
	});

	it("renders cancel button", () => {
		render(
			<DependentFormDialog open={true} onClose={vi.fn()} editing={false} />,
		);

		expect(
			screen.getByRole("button", { name: /Cancelar/i }),
		).toBeInTheDocument();
	});

	it("renders submit button with save text when not pending", () => {
		render(
			<DependentFormDialog open={true} onClose={vi.fn()} editing={false} />,
		);

		expect(screen.getByRole("button", { name: /Salvar/i })).toBeInTheDocument();
	});

	it("renders submit button with saving text when pending", () => {
		mockUseDependentForm.mockReturnValue({
			form: mockForm as never,
			onSubmit: vi.fn(),
			isPending: true,
		});

		render(
			<DependentFormDialog open={true} onClose={vi.fn()} editing={false} />,
		);

		expect(
			screen.getByRole("button", { name: /Salvando/i }),
		).toBeInTheDocument();
	});

	it("calls onClose when cancel button clicked", async () => {
		const onClose = vi.fn();
		render(
			<DependentFormDialog open={true} onClose={onClose} editing={false} />,
		);

		const cancelButton = screen.getAllByRole("button")[0];
		await userEvent.click(cancelButton);

		expect(onClose).toHaveBeenCalled();
	});

	it("disables submit button when isPending is true", () => {
		mockUseDependentForm.mockReturnValue({
			form: mockForm as never,
			onSubmit: vi.fn(),
			isPending: true,
		});

		render(
			<DependentFormDialog open={true} onClose={vi.fn()} editing={false} />,
		);

		const submitButton = screen.getByRole("button", { name: /Salvando/i });
		expect(submitButton).toBeDisabled();
	});
});
