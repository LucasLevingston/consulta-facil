import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockUsePermission = vi.hoisted(() => vi.fn());
const mockUseDeferredValue = vi.hoisted(() => vi.fn());
const mockUseAllAdminAppointments = vi.hoisted(() => vi.fn());
const mockUseProfessionalAppointments = vi.hoisted(() => vi.fn());
const mockUseMyProfessionalProfile = vi.hoisted(() => vi.fn());
const mockUseUrlListState = vi.hoisted(() => vi.fn());

vi.mock("@/components/auth/hooks", () => ({
	usePermission: mockUsePermission,
}));

vi.mock("react", async () => {
	const actual = await vi.importActual("react");
	return {
		...actual,
		useDeferredValue: mockUseDeferredValue,
	};
});

vi.mock("@/components/appointments/hooks", () => ({
	useAllAdminAppointments: mockUseAllAdminAppointments,
	useProfessionalAppointments: mockUseProfessionalAppointments,
}));

vi.mock("@/components/professionals/hooks", () => ({
	useMyProfessionalProfile: mockUseMyProfessionalProfile,
}));

vi.mock("@/hooks/use-url-list-state", () => ({
	useUrlListState: mockUseUrlListState,
}));

vi.mock("@/components/custom/appointment/AppointmentPaymentCard", () => ({
	AppointmentPaymentCard: ({
		appointment,
		showProfessionalName,
	}: {
		appointment: { id: string; patientName: string };
		showProfessionalName: boolean;
	}) => (
		<div data-testid={`payment-card-${appointment.id}`}>
			{appointment.patientName}
			{showProfessionalName && " (admin)"}
		</div>
	),
}));

vi.mock("@/components/custom/custom-pagination", () => ({
	CustomPagination: ({
		currentPage,
		totalPages,
		onPageChange,
	}: {
		currentPage: number;
		totalPages: number;
		onPageChange: (page: number) => void;
	}) => (
		<div>
			<button
				type="button"
				onClick={() => onPageChange(currentPage + 1)}
				disabled={currentPage >= totalPages}
			>
				Next
			</button>
			<span>{`Page ${currentPage} of ${totalPages}`}</span>
		</div>
	),
}));

vi.mock("@/components/custom/page-header", () => ({
	default: ({
		title,
		description,
		count,
		countLabel,
	}: {
		title: string;
		description: string;
		count: number;
		countLabel: string;
	}) => (
		<div>
			<h1>{title}</h1>
			<p>{description}</p>
			<span>{`${count} ${countLabel}`}</span>
		</div>
	),
}));

vi.mock("@/providers/query-boundary", () => ({
	QueryBoundary: ({
		isLoading,
		error,
		children,
	}: {
		isLoading: boolean;
		error?: Error | null;
		children: React.ReactNode;
	}) => (
		<div>
			{isLoading && <p>Loading...</p>}
			{error && <p>Error</p>}
			{!isLoading && !error && children}
		</div>
	),
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({
		value,
		onChange,
		placeholder,
	}: {
		value: string;
		onChange: (e: { target: { value: string } }) => void;
		placeholder: string;
	}) => (
		<input
			type="text"
			value={value}
			onChange={onChange}
			placeholder={placeholder}
			data-testid="search-input"
		/>
	),
}));

vi.mock("@/components/ui/select", () => ({
	Select: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="select-wrapper">{children}</div>
	),
	SelectTrigger: ({ children }: { children: React.ReactNode }) => (
		<button type="button" data-testid="select-trigger">
			{children}
		</button>
	),
	SelectValue: ({ placeholder }: { placeholder: string }) => (
		<span>{placeholder}</span>
	),
	SelectContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	SelectItem: ({
		value,
		children,
	}: {
		value: string;
		children: React.ReactNode;
	}) => <div data-testid={`select-item-${value}`}>{children}</div>,
}));

import { PaymentsContent } from "./payments-content";

describe("PaymentsContent", () => {
	beforeEach(() => {
		vi.clearAllMocks();

		mockUseDeferredValue.mockImplementation((v) => v);
		mockUseUrlListState.mockReturnValue({
			page: 1,
			get: (key: string) => {
				if (key === "q") return "";
				if (key === "status") return "";
				return null;
			},
			updateParams: vi.fn(),
		});
	});

	it("renders page header for professional user", () => {
		mockUsePermission.mockReturnValue({ role: "PROFESSIONAL" });
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-1" },
			isLoading: false,
		});
		mockUseProfessionalAppointments.mockReturnValue({
			data: {
				content: [],
				totalPages: 0,
				totalElements: 0,
			},
			isLoading: false,
			error: null,
		});

		render(<PaymentsContent />);

		expect(screen.getByText("Pagamentos")).toBeInTheDocument();
		expect(
			screen.getByText("Histórico de pagamentos das suas consultas."),
		).toBeInTheDocument();
	});

	it("renders page header for admin user", () => {
		mockUsePermission.mockReturnValue({ role: "ADMIN" });
		mockUseAllAdminAppointments.mockReturnValue({
			data: {
				content: [],
				totalPages: 0,
				totalElements: 0,
			},
			isLoading: false,
			error: null,
		});

		render(<PaymentsContent />);

		expect(
			screen.getByText("Histórico de pagamentos de toda a plataforma."),
		).toBeInTheDocument();
	});

	it("displays total paid amount when available", () => {
		mockUsePermission.mockReturnValue({ role: "PROFESSIONAL" });
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-1" },
			isLoading: false,
		});
		mockUseProfessionalAppointments.mockReturnValue({
			data: {
				content: [
					{
						id: "apt-1",
						patientName: "João",
						paymentStatus: "PAID",
						paymentAmount: 100,
					},
				],
				totalPages: 1,
				totalElements: 1,
			},
			isLoading: false,
			error: null,
		});

		render(<PaymentsContent />);

		expect(screen.getByText(/100,00/)).toBeInTheDocument();
	});

	it("hides total paid when no paid appointments", () => {
		mockUsePermission.mockReturnValue({ role: "PROFESSIONAL" });
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-1" },
			isLoading: false,
		});
		mockUseProfessionalAppointments.mockReturnValue({
			data: {
				content: [
					{
						id: "apt-1",
						patientName: "João",
						paymentStatus: "PENDING_PAYMENT",
						paymentAmount: 0,
					},
				],
				totalPages: 1,
				totalElements: 1,
			},
			isLoading: false,
			error: null,
		});

		render(<PaymentsContent />);

		expect(screen.queryByText("Total recebido")).not.toBeInTheDocument();
	});

	it("renders search input", () => {
		mockUsePermission.mockReturnValue({ role: "PROFESSIONAL" });
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-1" },
			isLoading: false,
		});
		mockUseProfessionalAppointments.mockReturnValue({
			data: {
				content: [],
				totalPages: 0,
				totalElements: 0,
			},
			isLoading: false,
			error: null,
		});

		render(<PaymentsContent />);

		expect(screen.getByTestId("search-input")).toBeInTheDocument();
	});

	it("renders status filter dropdown", () => {
		mockUsePermission.mockReturnValue({ role: "PROFESSIONAL" });
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-1" },
			isLoading: false,
		});
		mockUseProfessionalAppointments.mockReturnValue({
			data: {
				content: [],
				totalPages: 0,
				totalElements: 0,
			},
			isLoading: false,
			error: null,
		});

		render(<PaymentsContent />);

		expect(screen.getByTestId("select-wrapper")).toBeInTheDocument();
	});

	it("displays payment cards for appointments", () => {
		mockUsePermission.mockReturnValue({ role: "PROFESSIONAL" });
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-1" },
			isLoading: false,
		});
		mockUseProfessionalAppointments.mockReturnValue({
			data: {
				content: [
					{
						id: "apt-1",
						patientName: "João",
						paymentStatus: "PAID",
						paymentAmount: 100,
					},
					{
						id: "apt-2",
						patientName: "Maria",
						paymentStatus: "PENDING_PAYMENT",
						paymentAmount: 50,
					},
				],
				totalPages: 1,
				totalElements: 2,
			},
			isLoading: false,
			error: null,
		});

		render(<PaymentsContent />);

		expect(screen.getByTestId("payment-card-apt-1")).toBeInTheDocument();
		expect(screen.getByTestId("payment-card-apt-2")).toBeInTheDocument();
	});

	it("shows empty state when no appointments", () => {
		mockUsePermission.mockReturnValue({ role: "PROFESSIONAL" });
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-1" },
			isLoading: false,
		});
		mockUseProfessionalAppointments.mockReturnValue({
			data: {
				content: [],
				totalPages: 0,
				totalElements: 0,
			},
			isLoading: false,
			error: null,
		});

		render(<PaymentsContent />);

		expect(
			screen.getByText("Nenhum pagamento encontrado."),
		).toBeInTheDocument();
	});

	it("filters appointments by search query", () => {
		mockUsePermission.mockReturnValue({ role: "PROFESSIONAL" });
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-1" },
			isLoading: false,
		});

		const updateParams = vi.fn();
		mockUseUrlListState.mockReturnValue({
			page: 1,
			get: (key: string) => {
				if (key === "q") return "João";
				return null;
			},
			updateParams,
		});

		mockUseProfessionalAppointments.mockReturnValue({
			data: {
				content: [
					{
						id: "apt-1",
						patientName: "João",
						paymentStatus: "PAID",
						paymentAmount: 100,
					},
					{
						id: "apt-2",
						patientName: "Maria",
						paymentStatus: "PAID",
						paymentAmount: 50,
					},
				],
				totalPages: 1,
				totalElements: 2,
			},
			isLoading: false,
			error: null,
		});

		render(<PaymentsContent />);

		expect(screen.getByTestId("payment-card-apt-1")).toBeInTheDocument();
		expect(screen.queryByTestId("payment-card-apt-2")).not.toBeInTheDocument();
	});

	it("filters appointments by payment status", () => {
		mockUsePermission.mockReturnValue({ role: "PROFESSIONAL" });
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-1" },
			isLoading: false,
		});

		mockUseUrlListState.mockReturnValue({
			page: 1,
			get: (key: string) => {
				if (key === "status") return "PAID";
				return null;
			},
			updateParams: vi.fn(),
		});

		mockUseProfessionalAppointments.mockReturnValue({
			data: {
				content: [
					{
						id: "apt-1",
						patientName: "João",
						paymentStatus: "PAID",
						paymentAmount: 100,
					},
					{
						id: "apt-2",
						patientName: "Maria",
						paymentStatus: "PENDING_PAYMENT",
						paymentAmount: 50,
					},
				],
				totalPages: 1,
				totalElements: 2,
			},
			isLoading: false,
			error: null,
		});

		render(<PaymentsContent />);

		expect(screen.getByTestId("payment-card-apt-1")).toBeInTheDocument();
		expect(screen.queryByTestId("payment-card-apt-2")).not.toBeInTheDocument();
	});

	it("renders pagination component", () => {
		mockUsePermission.mockReturnValue({ role: "PROFESSIONAL" });
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-1" },
			isLoading: false,
		});
		mockUseProfessionalAppointments.mockReturnValue({
			data: {
				content: [],
				totalPages: 5,
				totalElements: 0,
			},
			isLoading: false,
			error: null,
		});

		render(<PaymentsContent />);

		expect(screen.getByText(/Page 1 of 5/)).toBeInTheDocument();
	});

	it("mostra erro quando o perfil profissional falha, em vez de lista vazia", () => {
		mockUsePermission.mockReturnValue({ role: "PROFESSIONAL" });
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: new Error("perfil indisponível"),
		});
		mockUseProfessionalAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		});

		render(<PaymentsContent />);

		expect(screen.getByText("Error")).toBeInTheDocument();
	});
});
