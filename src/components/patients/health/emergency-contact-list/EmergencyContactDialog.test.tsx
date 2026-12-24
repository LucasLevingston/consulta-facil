import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({
		open,
		children,
		onOpenChange,
	}: {
		open: boolean;
		children: React.ReactNode;
		onOpenChange?: (open: boolean) => void;
	}) => (
		<div data-testid="dialog" data-open={open}>
			{open && (
				<button
					type="button"
					onClick={() => onOpenChange?.(false)}
					style={{ background: "none", border: "none", padding: 0 }}
				>
					{children}
				</button>
			)}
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

vi.mock("./EmergencyContactDialogForm", () => ({
	EmergencyContactDialogForm: ({
		onSubmit,
		isPending,
	}: {
		onSubmit: (data: unknown) => void;
		isPending: boolean;
	}) => (
		<form
			data-testid="contact-form"
			onSubmit={(e) => {
				e.preventDefault();
				onSubmit({ name: "Test", phone: "123", email: "test@test.com" });
			}}
		>
			<button type="submit" disabled={isPending}>
				{isPending ? "Salvando..." : "Salvar"}
			</button>
		</form>
	),
}));

vi.mock("./use-add-emergency-contact", () => ({
	useAddEmergencyContact: () => ({
		mutate: vi.fn(),
		isPending: false,
	}),
}));

vi.mock("./use-update-emergency-contact", () => ({
	useUpdateEmergencyContact: () => ({
		mutate: vi.fn(),
		isPending: false,
	}),
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

import { EmergencyContactDialog } from "./EmergencyContactDialog";

describe("EmergencyContactDialog", () => {
	it("renders dialog with closed state initially", () => {
		render(
			<EmergencyContactDialog open={false} onClose={vi.fn()} editing={null} />,
		);
		const dialog = screen.getByTestId("dialog");
		expect(dialog).toHaveAttribute("data-open", "false");
	});

	it("renders dialog with open state", () => {
		render(<EmergencyContactDialog open editing={null} onClose={vi.fn()} />);
		const dialog = screen.getByTestId("dialog");
		expect(dialog).toHaveAttribute("data-open", "true");
	});

	it("displays title for new contact", () => {
		render(<EmergencyContactDialog open editing={null} onClose={vi.fn()} />);
		expect(screen.getByTestId("dialog-title")).toHaveTextContent(
			"Novo contato de emergência",
		);
	});

	it("displays title for editing contact", () => {
		const editing = {
			id: "123",
			name: "John",
			phone: "123456",
			email: "john@test.com",
			relationship: "spouse",
		};
		render(<EmergencyContactDialog open editing={editing} onClose={vi.fn()} />);
		expect(screen.getByTestId("dialog-title")).toHaveTextContent(
			"Editar contato",
		);
	});

	it("renders dialog content", () => {
		render(<EmergencyContactDialog open editing={null} onClose={vi.fn()} />);
		expect(screen.getByTestId("dialog-content")).toBeInTheDocument();
	});

	it("renders dialog header", () => {
		render(<EmergencyContactDialog open editing={null} onClose={vi.fn()} />);
		expect(screen.getByTestId("dialog-header")).toBeInTheDocument();
	});

	it("renders emergency contact form", () => {
		render(<EmergencyContactDialog open editing={null} onClose={vi.fn()} />);
		expect(screen.getByTestId("contact-form")).toBeInTheDocument();
	});

	it("renders dialog correctly with onClose prop", () => {
		const onClose = vi.fn();
		render(<EmergencyContactDialog open editing={null} onClose={onClose} />);
		expect(screen.getByTestId("dialog")).toBeInTheDocument();
		expect(onClose).not.toHaveBeenCalled();
	});
});
