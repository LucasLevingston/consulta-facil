import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({ children, open }: Record<string, unknown>) =>
		open ? <div data-testid="dialog">{children}</div> : null,
	DialogContent: ({ children }: Record<string, unknown>) => (
		<div data-testid="dialog-content">{children}</div>
	),
	DialogHeader: ({ children }: Record<string, unknown>) => (
		<div data-testid="dialog-header">{children}</div>
	),
	DialogTitle: ({ children }: Record<string, unknown>) => (
		<div data-testid="dialog-title">{children}</div>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		variant,
		disabled,
		onClick,
	}: Record<string, unknown>) => (
		<button
			data-testid="button"
			data-variant={variant}
			disabled={Boolean(disabled)}
			onClick={onClick}
			type="button"
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({ value, onChange, placeholder }: Record<string, unknown>) => (
		<input
			data-testid="input"
			value={String(value)}
			onChange={onChange}
			placeholder={String(placeholder)}
		/>
	),
}));

vi.mock("@/components/ui/label", () => ({
	Label: ({ children }: Record<string, unknown>) => (
		<div data-testid="label">{children}</div>
	),
}));

vi.mock("./DocumentTypeSelect", () => ({
	DocumentTypeSelect: ({ value, onChange }: Record<string, unknown>) => (
		<select
			data-testid="document-type-select"
			value={String(value)}
			onChange={(e) => onChange(e.target.value)}
		>
			<option value="OTHER">Outro</option>
			<option value="ID">Documento de Identidade</option>
		</select>
	),
}));

vi.mock("./use-upload-document", () => ({
	useUploadDocument: () => ({
		mutate: vi.fn(),
		isPending: false,
	}),
}));

import { DocumentUploadDialog } from "./DocumentUploadDialog";

describe("DocumentUploadDialog", () => {
	const mockFile = new File(["content"], "test.pdf", {
		type: "application/pdf",
	});

	it("does not render when open is false", () => {
		const { container } = render(
			<DocumentUploadDialog open={false} onClose={vi.fn()} file={mockFile} />,
		);

		expect(
			container.querySelector('[data-testid="dialog"]'),
		).not.toBeInTheDocument();
	});

	it("renders dialog when open is true", () => {
		render(
			<DocumentUploadDialog open={true} onClose={vi.fn()} file={mockFile} />,
		);

		expect(screen.getByTestId("dialog")).toBeInTheDocument();
	});

	it("displays dialog title", () => {
		render(
			<DocumentUploadDialog open={true} onClose={vi.fn()} file={mockFile} />,
		);

		expect(screen.getByText("Enviar documento")).toBeInTheDocument();
	});

	it("displays file name when file is provided", () => {
		render(
			<DocumentUploadDialog open={true} onClose={vi.fn()} file={mockFile} />,
		);

		expect(screen.getByText("test.pdf")).toBeInTheDocument();
		expect(screen.getByText(/Arquivo:/)).toBeInTheDocument();
	});

	it("renders document type select", () => {
		render(
			<DocumentUploadDialog open={true} onClose={vi.fn()} file={mockFile} />,
		);

		expect(screen.getByTestId("document-type-select")).toBeInTheDocument();
	});

	it("renders optional description label", () => {
		render(
			<DocumentUploadDialog open={true} onClose={vi.fn()} file={mockFile} />,
		);

		expect(screen.getByText("Tipo de documento")).toBeInTheDocument();
		expect(screen.getByText("Descrição (opcional)")).toBeInTheDocument();
	});

	it("renders description input field", () => {
		render(
			<DocumentUploadDialog open={true} onClose={vi.fn()} file={mockFile} />,
		);

		const inputs = screen.getAllByTestId("input");
		expect(inputs.length).toBeGreaterThan(0);
	});

	it("displays cancel and submit buttons", () => {
		render(
			<DocumentUploadDialog open={true} onClose={vi.fn()} file={mockFile} />,
		);

		const buttons = screen.getAllByTestId("button");
		expect(buttons.length).toBeGreaterThanOrEqual(2);
	});

	it("calls onClose when cancel button is clicked", () => {
		const onClose = vi.fn();
		render(
			<DocumentUploadDialog open={true} onClose={onClose} file={mockFile} />,
		);

		const cancelButton = screen.getByRole("button", { name: /Cancelar/i });
		cancelButton.click();

		expect(onClose).toHaveBeenCalled();
	});

	it("renders with no file when file prop is null", () => {
		render(<DocumentUploadDialog open={true} onClose={vi.fn()} file={null} />);

		expect(screen.queryByText(/test.pdf/)).not.toBeInTheDocument();
	});

	it("renders dialog content", () => {
		render(
			<DocumentUploadDialog open={true} onClose={vi.fn()} file={mockFile} />,
		);

		expect(screen.getByTestId("dialog-content")).toBeInTheDocument();
	});

	it("displays description placeholder text", () => {
		render(
			<DocumentUploadDialog open={true} onClose={vi.fn()} file={mockFile} />,
		);

		const descriptionInput = screen.getByPlaceholderText(
			/Ex: Carteirinha Unimed/i,
		);
		expect(descriptionInput).toBeInTheDocument();
	});
});
