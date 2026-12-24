import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/error-state/error-state", () => ({
	ErrorState: ({
		message,
		onRetry,
	}: {
		message: string;
		onRetry: () => void;
	}) => (
		<div>
			<p>{message}</p>
			<button type="button" onClick={onRetry}>
				Retry
			</button>
		</div>
	),
}));

vi.mock("@/components/custom/custom-button", () => ({
	CustomButton: ({ children, onClick, ...props }: never) => (
		<button type="button" onClick={onClick} {...props}>
			{children}
		</button>
	),
}));

vi.mock("./ProntuarioEditForm", () => ({
	ProntuarioEditForm: () => <div data-testid="edit-form">Edit Form</div>,
}));

vi.mock("./ProntuarioReadView", () => ({
	ProntuarioReadView: () => <div data-testid="read-view">Read View</div>,
}));

vi.mock("./use-prontuario-section", () => ({
	useProntuarioSection: vi.fn(() => ({
		prontuario: null,
		isLoading: false,
		isError: false,
		refetch: vi.fn(),
		editing: false,
		form: {},
		isPending: false,
		startEdit: vi.fn(),
		handleSave: vi.fn(),
		setEditing: vi.fn(),
		setForm: vi.fn(),
	})),
}));

import { ProntuarioSection } from "./ProntuarioSection";
import { useProntuarioSection } from "./use-prontuario-section";

describe("ProntuarioSection", () => {
	it("does not render when isLoading is true", () => {
		vi.mocked(useProntuarioSection).mockReturnValueOnce({
			prontuario: null,
			isLoading: true,
			isError: false,
			refetch: vi.fn(),
			editing: false,
			form: {},
			isPending: false,
			startEdit: vi.fn(),
			handleSave: vi.fn(),
			setEditing: vi.fn(),
			setForm: vi.fn(),
		} as never);

		const { container } = render(
			<ProntuarioSection appointmentId="apt-1" canEdit />,
		);
		expect(container.firstChild).toBeNull();
	});

	it("renders error state when isError is true", () => {
		const mockRefetch = vi.fn();
		vi.mocked(useProntuarioSection).mockReturnValueOnce({
			prontuario: null,
			isLoading: false,
			isError: true,
			refetch: mockRefetch,
			editing: false,
			form: {},
			isPending: false,
			startEdit: vi.fn(),
			handleSave: vi.fn(),
			setEditing: vi.fn(),
			setForm: vi.fn(),
		} as never);

		render(<ProntuarioSection appointmentId="apt-1" canEdit />);
		expect(
			screen.getByText("Erro ao carregar prontuário."),
		).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
	});

	it("renders card with prontuario title", () => {
		render(<ProntuarioSection appointmentId="apt-1" canEdit />);
		expect(screen.getByText("Prontuário")).toBeInTheDocument();
	});

	it("renders Preencher button when no prontuario and canEdit", () => {
		vi.mocked(useProntuarioSection).mockReturnValueOnce({
			prontuario: null,
			isLoading: false,
			isError: false,
			refetch: vi.fn(),
			editing: false,
			form: {},
			isPending: false,
			startEdit: vi.fn(),
			handleSave: vi.fn(),
			setEditing: vi.fn(),
			setForm: vi.fn(),
		} as never);

		render(<ProntuarioSection appointmentId="apt-1" canEdit />);
		expect(
			screen.getByRole("button", { name: "Preencher" }),
		).toBeInTheDocument();
	});

	it("renders Editar button when prontuario exists and canEdit", () => {
		vi.mocked(useProntuarioSection).mockReturnValueOnce({
			prontuario: { content: "Test" },
			isLoading: false,
			isError: false,
			refetch: vi.fn(),
			editing: false,
			form: {},
			isPending: false,
			startEdit: vi.fn(),
			handleSave: vi.fn(),
			setEditing: vi.fn(),
			setForm: vi.fn(),
		} as never);

		render(<ProntuarioSection appointmentId="apt-1" canEdit />);
		expect(screen.getByRole("button", { name: "Editar" })).toBeInTheDocument();
	});

	it("does not render edit button when canEdit is false", () => {
		render(<ProntuarioSection appointmentId="apt-1" canEdit={false} />);
		expect(
			screen.queryByRole("button", { name: "Preencher" }),
		).not.toBeInTheDocument();
		expect(
			screen.queryByRole("button", { name: "Editar" }),
		).not.toBeInTheDocument();
	});

	it("renders empty state message when no prontuario and canEdit", () => {
		vi.mocked(useProntuarioSection).mockReturnValueOnce({
			prontuario: null,
			isLoading: false,
			isError: false,
			refetch: vi.fn(),
			editing: false,
			form: {},
			isPending: false,
			startEdit: vi.fn(),
			handleSave: vi.fn(),
			setEditing: vi.fn(),
			setForm: vi.fn(),
		} as never);

		render(<ProntuarioSection appointmentId="apt-1" canEdit />);
		expect(
			screen.getByText(/Prontuário não preenchido. Clique em "Preencher"/),
		).toBeInTheDocument();
	});

	it("renders unavailable state when no prontuario and cannot edit", () => {
		vi.mocked(useProntuarioSection).mockReturnValueOnce({
			prontuario: null,
			isLoading: false,
			isError: false,
			refetch: vi.fn(),
			editing: false,
			form: {},
			isPending: false,
			startEdit: vi.fn(),
			handleSave: vi.fn(),
			setEditing: vi.fn(),
			setForm: vi.fn(),
		} as never);

		render(<ProntuarioSection appointmentId="apt-1" canEdit={false} />);
		expect(screen.getByText("Prontuário não disponível.")).toBeInTheDocument();
	});

	it("renders edit form when editing is true", () => {
		vi.mocked(useProntuarioSection).mockReturnValueOnce({
			prontuario: null,
			isLoading: false,
			isError: false,
			refetch: vi.fn(),
			editing: true,
			form: {},
			isPending: false,
			startEdit: vi.fn(),
			handleSave: vi.fn(),
			setEditing: vi.fn(),
			setForm: vi.fn(),
		} as never);

		render(<ProntuarioSection appointmentId="apt-1" canEdit />);
		expect(screen.getByTestId("edit-form")).toBeInTheDocument();
	});

	it("renders read view when prontuario exists and not editing", () => {
		vi.mocked(useProntuarioSection).mockReturnValueOnce({
			prontuario: { content: "Test content" },
			isLoading: false,
			isError: false,
			refetch: vi.fn(),
			editing: false,
			form: {},
			isPending: false,
			startEdit: vi.fn(),
			handleSave: vi.fn(),
			setEditing: vi.fn(),
			setForm: vi.fn(),
		} as never);

		render(<ProntuarioSection appointmentId="apt-1" canEdit />);
		expect(screen.getByTestId("read-view")).toBeInTheDocument();
	});
});
