import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description, icon }: never) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			<div>{icon}</div>
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));
vi.mock("@/components/dependents/DependentCard", () => ({
	DependentCard: ({ dependent, onEdit, onDelete, deleting }: never) => (
		<div data-testid={`dependent-card-${dependent.id}`}>
			<p>{dependent.name}</p>
			<button
				type="button"
				onClick={() => onEdit(dependent)}
				data-testid={`edit-btn-${dependent.id}`}
			>
				Edit
			</button>
			<button
				type="button"
				onClick={() => onDelete(dependent.id)}
				data-testid={`delete-btn-${dependent.id}`}
				disabled={deleting}
			>
				Delete
			</button>
		</div>
	),
}));
vi.mock("@/components/dependents/DependentFormDialog", () => ({
	DependentFormDialog: ({ open, onClose, editing }: never) => (
		<div data-testid="dependent-form-dialog">
			{open && (
				<div>
					<p>{editing ? "Editing dependent" : "Creating dependent"}</p>
					<button
						type="button"
						onClick={onClose}
						data-testid="close-dialog-btn"
					>
						Close
					</button>
				</div>
			)}
		</div>
	),
}));
vi.mock("@/components/dependents/hooks", () => ({
	useMyDependents: vi.fn(),
}));
vi.mock("./use-dependents-page", () => ({
	useDependentsPage: vi.fn(),
}));

import { useMyDependents } from "@/components/dependents/hooks";
import { DependentsView } from "./dependents-view";
import { useDependentsPage } from "./use-dependents-page";

const mockUseMyDependents = vi.mocked(useMyDependents);
const mockUseDependentsPage = vi.mocked(useDependentsPage);

describe("DependentsView", () => {
	it("renders page header with correct title and description", () => {
		mockUseMyDependents.mockReturnValue({
			data: [],
		} as never);
		mockUseDependentsPage.mockReturnValue({
			dialogOpen: false,
			setDialogOpen: vi.fn(),
			editing: undefined,
			openCreate: vi.fn(),
			openEdit: vi.fn(),
			handleDelete: vi.fn(),
			deleting: false,
		} as never);

		render(<DependentsView />);

		expect(screen.getByText("Meus Dependentes")).toBeInTheDocument();
		expect(
			screen.getByText(
				"Gerencie filhos e outros dependentes vinculados à sua conta.",
			),
		).toBeInTheDocument();
	});

	it("renders add dependent button", () => {
		mockUseMyDependents.mockReturnValue({
			data: [],
		} as never);
		const mockOpenCreate = vi.fn();
		mockUseDependentsPage.mockReturnValue({
			dialogOpen: false,
			setDialogOpen: vi.fn(),
			editing: undefined,
			openCreate: mockOpenCreate,
			openEdit: vi.fn(),
			handleDelete: vi.fn(),
			deleting: false,
		} as never);

		render(<DependentsView />);

		const addButton = screen.getByRole("button", {
			name: /adicionar dependente/i,
		});
		expect(addButton).toBeInTheDocument();
	});

	it("calls openCreate when add button is clicked", async () => {
		const user = userEvent.setup();
		mockUseMyDependents.mockReturnValue({
			data: [],
		} as never);
		const mockOpenCreate = vi.fn();
		mockUseDependentsPage.mockReturnValue({
			dialogOpen: false,
			setDialogOpen: vi.fn(),
			editing: undefined,
			openCreate: mockOpenCreate,
			openEdit: vi.fn(),
			handleDelete: vi.fn(),
			deleting: false,
		} as never);

		render(<DependentsView />);

		const addButton = screen.getByRole("button", {
			name: /adicionar dependente/i,
		});
		await user.click(addButton);

		expect(mockOpenCreate).toHaveBeenCalledOnce();
	});

	it("renders empty state when no dependents exist", () => {
		mockUseMyDependents.mockReturnValue({
			data: [],
		} as never);
		const mockOpenCreate = vi.fn();
		mockUseDependentsPage.mockReturnValue({
			dialogOpen: false,
			setDialogOpen: vi.fn(),
			editing: undefined,
			openCreate: mockOpenCreate,
			openEdit: vi.fn(),
			handleDelete: vi.fn(),
			deleting: false,
		} as never);

		render(<DependentsView />);

		expect(
			screen.getByText("Nenhum dependente cadastrado."),
		).toBeInTheDocument();
	});

	it("renders dependent cards for each dependent", () => {
		const mockDependents = [
			{ id: "dep-1", name: "Filho 1" },
			{ id: "dep-2", name: "Filho 2" },
		];

		mockUseMyDependents.mockReturnValue({
			data: mockDependents,
		} as never);
		mockUseDependentsPage.mockReturnValue({
			dialogOpen: false,
			setDialogOpen: vi.fn(),
			editing: undefined,
			openCreate: vi.fn(),
			openEdit: vi.fn(),
			handleDelete: vi.fn(),
			deleting: false,
		} as never);

		render(<DependentsView />);

		expect(screen.getByTestId("dependent-card-dep-1")).toBeInTheDocument();
		expect(screen.getByTestId("dependent-card-dep-2")).toBeInTheDocument();
	});

	it("renders form dialog with correct state", () => {
		mockUseMyDependents.mockReturnValue({
			data: [],
		} as never);
		mockUseDependentsPage.mockReturnValue({
			dialogOpen: true,
			setDialogOpen: vi.fn(),
			editing: { id: "dep-1", name: "Filho 1" },
			openCreate: vi.fn(),
			openEdit: vi.fn(),
			handleDelete: vi.fn(),
			deleting: false,
		} as never);

		render(<DependentsView />);

		expect(screen.getByText("Editing dependent")).toBeInTheDocument();
	});

	it("renders suspense boundary", () => {
		mockUseMyDependents.mockReturnValue({
			data: [],
		} as never);
		mockUseDependentsPage.mockReturnValue({
			dialogOpen: false,
			setDialogOpen: vi.fn(),
			editing: undefined,
			openCreate: vi.fn(),
			openEdit: vi.fn(),
			handleDelete: vi.fn(),
			deleting: false,
		} as never);

		render(<DependentsView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("só exclui o dependente depois da confirmação", async () => {
		const handleDelete = vi.fn();
		mockUseMyDependents.mockReturnValue({
			data: [{ id: "d-1", name: "Ana Teste" }],
		} as never);
		mockUseDependentsPage.mockReturnValue({
			dialogOpen: false,
			setDialogOpen: vi.fn(),
			editing: null,
			openCreate: vi.fn(),
			openEdit: vi.fn(),
			handleDelete,
			deleting: false,
		} as never);
		const user = userEvent.setup();
		render(<DependentsView />);

		await user.click(screen.getByTestId("delete-btn-d-1"));
		expect(handleDelete).not.toHaveBeenCalled();

		await user.click(screen.getByRole("button", { name: "Excluir" }));
		expect(handleDelete).toHaveBeenCalledWith("d-1");
	});
});
