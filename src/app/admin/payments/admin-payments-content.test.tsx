import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	CreditCard: () => null,
	Search: () => null,
}));

vi.mock("react", async () => {
	const actual = await vi.importActual("react");
	return {
		...actual,
		useDeferredValue: (v: unknown) => v,
	};
});

vi.mock("@/components/appointments/hooks", () => ({
	useAllAdminAppointments: vi.fn(),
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
			{appointment.patientName} {showProfessionalName ? "(prof)" : ""}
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
		<div data-testid="pagination">
			<button
				type="button"
				onClick={() => onPageChange(2)}
				data-testid="next-page"
			>
				Page {currentPage} of {totalPages}
			</button>
		</div>
	),
}));

vi.mock("@/components/custom/page-header", () => ({
	default: ({
		title,
		description,
		icon: _icon,
		count,
		countLabel,
	}: {
		title: string;
		description: string;
		icon: unknown;
		count: number;
		countLabel: string;
	}) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			{count && <span>{count}</span>}
			{countLabel && <span>{countLabel}</span>}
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
			data-testid="search-input"
			type="text"
			value={value}
			onChange={onChange}
			placeholder={placeholder}
		/>
	),
}));

vi.mock("@/components/ui/select", () => ({
	Select: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="select-wrapper">{children}</div>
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
	}) => (
		<option value={value} data-testid={`select-item-${value}`}>
			{children}
		</option>
	),
	SelectTrigger: ({
		children,
		className: _className,
	}: {
		children: React.ReactNode;
		className: string;
	}) => (
		<button type="button" data-testid="select-trigger">
			{children}
		</button>
	),
	SelectValue: ({ placeholder }: { placeholder: string }) => (
		<span>{placeholder}</span>
	),
}));

vi.mock("@/hooks/use-url-list-state", () => ({
	useUrlListState: vi.fn(),
}));

vi.mock("@/utils/constants/pagination", () => ({
	ITEMS_PER_PAGE: 10,
}));

import { useAllAdminAppointments } from "@/components/appointments/hooks";
import { useUrlListState } from "@/hooks/use-url-list-state";
import { AdminPaymentsContent } from "./admin-payments-content";

const mockUseAllAdminAppointments = vi.mocked(useAllAdminAppointments);
const mockUseUrlListState = vi.mocked(useUrlListState);

describe("AdminPaymentsContent", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders page header with title and description", () => {
		mockUseUrlListState.mockReturnValue({
			page: 1,
			get: vi.fn(() => null),
			updateParams: vi.fn(),
		} as never);

		mockUseAllAdminAppointments.mockReturnValue({
			data: { content: [], totalPages: 0, totalElements: 0 },
		} as never);

		render(<AdminPaymentsContent />);

		expect(screen.getByText("Pagamentos")).toBeInTheDocument();
		expect(
			screen.getByText("Histórico de pagamentos de toda a plataforma."),
		).toBeInTheDocument();
	});

	it("renders empty state when no appointments", () => {
		mockUseUrlListState.mockReturnValue({
			page: 1,
			get: vi.fn(() => null),
			updateParams: vi.fn(),
		} as never);

		mockUseAllAdminAppointments.mockReturnValue({
			data: { content: [], totalPages: 0, totalElements: 0 },
		} as never);

		render(<AdminPaymentsContent />);

		expect(
			screen.getByText("Nenhum pagamento encontrado."),
		).toBeInTheDocument();
	});

	it("renders payment cards when appointments exist", () => {
		const appointments = [
			{
				id: "apt-1",
				patientName: "João Silva",
				professionalName: "Dr. Maria",
				paymentStatus: "PAID",
				paymentAmount: 100,
			},
			{
				id: "apt-2",
				patientName: "Ana Santos",
				professionalName: "Dr. Pedro",
				paymentStatus: "PAID",
				paymentAmount: 150,
			},
		];

		mockUseUrlListState.mockReturnValue({
			page: 1,
			get: vi.fn(() => null),
			updateParams: vi.fn(),
		} as never);

		mockUseAllAdminAppointments.mockReturnValue({
			data: { content: appointments, totalPages: 1, totalElements: 2 },
		} as never);

		render(<AdminPaymentsContent />);

		expect(screen.getByTestId("payment-card-apt-1")).toBeInTheDocument();
		expect(screen.getByTestId("payment-card-apt-2")).toBeInTheDocument();
	});

	it("displays total paid amount when greater than zero", () => {
		const appointments = [
			{
				id: "apt-1",
				patientName: "João",
				professionalName: "Dr. Maria",
				paymentStatus: "PAID",
				paymentAmount: 250.5,
			},
		];

		mockUseUrlListState.mockReturnValue({
			page: 1,
			get: vi.fn(() => null),
			updateParams: vi.fn(),
		} as never);

		mockUseAllAdminAppointments.mockReturnValue({
			data: { content: appointments, totalPages: 1, totalElements: 1 },
		} as never);

		render(<AdminPaymentsContent />);

		expect(
			screen.getByText("Total recebido na plataforma"),
		).toBeInTheDocument();
	});

	it("hides total paid when no paid appointments", () => {
		const appointments = [
			{
				id: "apt-1",
				patientName: "João",
				professionalName: "Dr. Maria",
				paymentStatus: "PENDING_PAYMENT",
				paymentAmount: 0,
			},
		];

		mockUseUrlListState.mockReturnValue({
			page: 1,
			get: vi.fn(() => null),
			updateParams: vi.fn(),
		} as never);

		mockUseAllAdminAppointments.mockReturnValue({
			data: { content: appointments, totalPages: 1, totalElements: 1 },
		} as never);

		render(<AdminPaymentsContent />);

		expect(
			screen.queryByText("Total recebido na plataforma"),
		).not.toBeInTheDocument();
	});

	it("filters appointments by search query", () => {
		const appointments = [
			{
				id: "apt-1",
				patientName: "João Silva",
				professionalName: "Dr. Maria",
				paymentStatus: "PAID",
				paymentAmount: 100,
			},
			{
				id: "apt-2",
				patientName: "Ana Santos",
				professionalName: "Dr. Pedro",
				paymentStatus: "PAID",
				paymentAmount: 150,
			},
		];

		mockUseUrlListState.mockReturnValue({
			page: 1,
			get: (key: string) => (key === "q" ? "João" : null),
			updateParams: vi.fn(),
		} as never);

		mockUseAllAdminAppointments.mockReturnValue({
			data: { content: appointments, totalPages: 1, totalElements: 2 },
		} as never);

		render(<AdminPaymentsContent />);

		expect(screen.getByTestId("payment-card-apt-1")).toBeInTheDocument();
		expect(screen.queryByTestId("payment-card-apt-2")).not.toBeInTheDocument();
	});

	it("filters appointments by payment status", () => {
		const appointments = [
			{
				id: "apt-1",
				patientName: "João",
				professionalName: "Dr. Maria",
				paymentStatus: "PAID",
				paymentAmount: 100,
			},
			{
				id: "apt-2",
				patientName: "Ana",
				professionalName: "Dr. Pedro",
				paymentStatus: "PENDING_PAYMENT",
				paymentAmount: 150,
			},
		];

		mockUseUrlListState.mockReturnValue({
			page: 1,
			get: (key: string) => (key === "status" ? "PAID" : null),
			updateParams: vi.fn(),
		} as never);

		mockUseAllAdminAppointments.mockReturnValue({
			data: { content: appointments, totalPages: 1, totalElements: 2 },
		} as never);

		render(<AdminPaymentsContent />);

		expect(screen.getByTestId("payment-card-apt-1")).toBeInTheDocument();
		expect(screen.queryByTestId("payment-card-apt-2")).not.toBeInTheDocument();
	});

	it("renders pagination component", () => {
		mockUseUrlListState.mockReturnValue({
			page: 1,
			get: vi.fn(() => null),
			updateParams: vi.fn(),
		} as never);

		mockUseAllAdminAppointments.mockReturnValue({
			data: { content: [], totalPages: 5, totalElements: 50 },
		} as never);

		render(<AdminPaymentsContent />);

		expect(screen.getByTestId("pagination")).toBeInTheDocument();
	});

	it("calls updateParams when search input changes", async () => {
		const updateParams = vi.fn();
		mockUseUrlListState.mockReturnValue({
			page: 1,
			get: vi.fn(() => ""),
			updateParams,
		} as never);

		mockUseAllAdminAppointments.mockReturnValue({
			data: { content: [], totalPages: 0, totalElements: 0 },
		} as never);

		const user = userEvent.setup();
		render(<AdminPaymentsContent />);

		const searchInput = screen.getByTestId("search-input");
		await user.type(searchInput, "teste");

		expect(updateParams).toHaveBeenCalled();
	});
});
