import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	UserPlus: () => <div>user-plus</div>,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		onClick,
		children,
		...props
	}: {
		onClick?: () => void;
		children: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<button type="button" onClick={onClick} {...props}>
			{children}
		</button>
	),
}));

vi.mock("./ReceptionistInviteForm", () => ({
	ReceptionistInviteForm: ({
		onCancel,
		onSubmit,
	}: {
		onCancel: () => void;
		onSubmit: () => void;
		[key: string]: unknown;
	}) => (
		<div data-testid="receptionist-invite-form">
			<button type="button" onClick={onCancel}>
				cancel
			</button>
			<button type="button" onClick={onSubmit}>
				submit
			</button>
		</div>
	),
}));

vi.mock("./ReceptionistList", () => ({
	ReceptionistList: ({
		onRemove,
	}: {
		onRemove: (id: string) => void;
		[key: string]: unknown;
	}) => (
		<div data-testid="receptionist-list">
			<button type="button" onClick={() => onRemove("rec-1")}>
				remove-1
			</button>
		</div>
	),
}));

vi.mock("./use-clinic-receptionists", () => ({
	useClinicReceptionists: vi.fn(),
}));

vi.mock("./use-invite-receptionist", () => ({
	useInviteReceptionist: vi.fn(),
}));

vi.mock("./use-remove-receptionist", () => ({
	useRemoveReceptionist: vi.fn(),
}));

vi.mock("@hookform/resolvers/zod", () => ({
	zodResolver: () => vi.fn(),
}));

vi.mock("react-hook-form", () => ({
	useForm: () => ({
		reset: vi.fn(),
		handleSubmit: (fn: (v: unknown) => void) => () => fn({}),
	}),
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("@/features/clinics", () => ({
	inviteReceptionistSchema: {},
}));

import { ReceptionistsSection } from "./ReceptionistsSection";
import { useClinicReceptionists } from "./use-clinic-receptionists";
import { useInviteReceptionist } from "./use-invite-receptionist";
import { useRemoveReceptionist } from "./use-remove-receptionist";

const mockUseClinicReceptionists = vi.mocked(useClinicReceptionists);
const mockUseInviteReceptionist = vi.mocked(useInviteReceptionist);
const mockUseRemoveReceptionist = vi.mocked(useRemoveReceptionist);

describe("ReceptionistsSection", () => {
	const clinicId = "clinic-123";

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders nothing when loading", () => {
		mockUseClinicReceptionists.mockReturnValue({
			data: [],
			isLoading: true,
		} as never);
		mockUseInviteReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);
		mockUseRemoveReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);

		const { container } = render(<ReceptionistsSection clinicId={clinicId} />);
		expect(container.firstChild).toBeNull();
	});

	it("renders section header", () => {
		mockUseClinicReceptionists.mockReturnValue({
			data: [],
			isLoading: false,
		} as never);
		mockUseInviteReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);
		mockUseRemoveReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);

		render(<ReceptionistsSection clinicId={clinicId} />);
		expect(screen.getByText("Recepcionistas")).toBeInTheDocument();
		expect(
			screen.getByText("Usuários com acesso à recepção desta clínica."),
		).toBeInTheDocument();
	});

	it("renders add button initially", () => {
		mockUseClinicReceptionists.mockReturnValue({
			data: [],
			isLoading: false,
		} as never);
		mockUseInviteReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);
		mockUseRemoveReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);

		render(<ReceptionistsSection clinicId={clinicId} />);
		expect(
			screen.getByRole("button", { name: /adicionar/i }),
		).toBeInTheDocument();
	});

	it("shows empty state when no receptionists", () => {
		mockUseClinicReceptionists.mockReturnValue({
			data: [],
			isLoading: false,
		} as never);
		mockUseInviteReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);
		mockUseRemoveReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);

		render(<ReceptionistsSection clinicId={clinicId} />);
		expect(
			screen.getByText("Nenhum recepcionista cadastrado."),
		).toBeInTheDocument();
	});

	it("shows invite form when add button clicked", async () => {
		mockUseClinicReceptionists.mockReturnValue({
			data: [],
			isLoading: false,
		} as never);
		mockUseInviteReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);
		mockUseRemoveReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);

		render(<ReceptionistsSection clinicId={clinicId} />);
		const addButton = screen.getByRole("button", { name: /adicionar/i });
		await userEvent.click(addButton);
		expect(screen.getByTestId("receptionist-invite-form")).toBeInTheDocument();
	});

	it("hides add button when form is open", async () => {
		mockUseClinicReceptionists.mockReturnValue({
			data: [],
			isLoading: false,
		} as never);
		mockUseInviteReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);
		mockUseRemoveReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);

		render(<ReceptionistsSection clinicId={clinicId} />);
		const addButton = screen.getByRole("button", { name: /adicionar/i });
		await userEvent.click(addButton);
		expect(
			screen.queryByRole("button", { name: /adicionar/i }),
		).not.toBeInTheDocument();
	});

	it("renders receptionist list when receptionists exist", () => {
		mockUseClinicReceptionists.mockReturnValue({
			data: [{ id: "rec-1", name: "John", email: "john@example.com" }],
			isLoading: false,
		} as never);
		mockUseInviteReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);
		mockUseRemoveReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);

		render(<ReceptionistsSection clinicId={clinicId} />);
		expect(screen.getByTestId("receptionist-list")).toBeInTheDocument();
	});

	it("passes clinicId to useClinicReceptionists hook", () => {
		mockUseClinicReceptionists.mockReturnValue({
			data: [],
			isLoading: false,
		} as never);
		mockUseInviteReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);
		mockUseRemoveReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);

		render(<ReceptionistsSection clinicId={clinicId} />);
		expect(mockUseClinicReceptionists).toHaveBeenCalledWith(clinicId);
	});

	it("shows an error message instead of the empty state when loading fails", () => {
		mockUseClinicReceptionists.mockReturnValue({
			data: undefined,
			isLoading: false,
			isError: true,
		} as never);
		mockUseInviteReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);
		mockUseRemoveReceptionist.mockReturnValue({
			mutateAsync: vi.fn(),
		} as never);

		render(<ReceptionistsSection clinicId={clinicId} />);
		expect(
			screen.getByText("Não foi possível carregar os recepcionistas."),
		).toBeInTheDocument();
		expect(
			screen.queryByText("Nenhum recepcionista cadastrado."),
		).not.toBeInTheDocument();
	});
});
