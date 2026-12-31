import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	CreditCard: () => null,
}));

vi.mock("@/components/custom/custom-button", () => ({
	CustomButton: ({
		children,
		onClick,
		...props
	}: {
		children: React.ReactNode;
		onClick?: () => void;
	} & Record<string, unknown>) => (
		<button {...props} onClick={onClick} type="button">
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h2>{children}</h2>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
}));

vi.mock("./use-create-payment", () => ({
	useCreatePayment: () => ({
		mutateAsync: vi.fn().mockResolvedValue({
			checkoutUrl: "https://example.com/checkout",
		}),
		isPending: false,
	}),
}));

import type { AppointmentResponse } from "@/features/appointments";
import { AppointmentPaymentSection } from "./AppointmentPaymentSection";

describe("AppointmentPaymentSection", () => {
	const baseAppointment: AppointmentResponse = {
		id: "appt-1",
		patientId: "patient-1",
		patientName: "João Silva",
		professionalId: "prof-1",
		professionalName: "Dr. Maria",
		scheduledAt: "2026-12-15T14:30:00Z",
		previousScheduledAt: undefined,
		status: "CONFIRMED",
		appointmentType: "PRESENCIAL",
		isOnline: false,
		meetLink: undefined,
		reason: undefined,
		paymentStatus: "PENDING_PAYMENT",
		paymentAmount: 150,
		createdAt: "2026-12-01T10:00:00Z",
		updatedAt: "2026-12-01T10:00:00Z",
	};

	it("renders Card when status is PENDING_PAYMENT", () => {
		render(<AppointmentPaymentSection appointment={baseAppointment} />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});

	it("renders Pagamento antecipado heading for PENDING_PAYMENT", () => {
		render(<AppointmentPaymentSection appointment={baseAppointment} />);
		expect(screen.getByText("Pagamento antecipado")).toBeInTheDocument();
	});

	it("renders pending payment message", () => {
		render(<AppointmentPaymentSection appointment={baseAppointment} />);
		expect(screen.getByText(/Pagamento pendente/)).toBeInTheDocument();
	});

	it("renders Pagar consulta button", () => {
		render(<AppointmentPaymentSection appointment={baseAppointment} />);
		expect(
			screen.getByRole("button", { name: /Pagar consulta/ }),
		).toBeInTheDocument();
	});

	it("renders success state when payment is PAID", () => {
		const paidAppointment: AppointmentResponse = {
			...baseAppointment,
			paymentStatus: "PAID",
		};
		render(<AppointmentPaymentSection appointment={paidAppointment} />);
		expect(screen.getByText("Pagamento confirmado")).toBeInTheDocument();
	});

	it("renders formatted payment amount when PAID", () => {
		const paidAppointment: AppointmentResponse = {
			...baseAppointment,
			paymentStatus: "PAID",
			paymentAmount: 150,
		};
		render(<AppointmentPaymentSection appointment={paidAppointment} />);
		expect(screen.getByText(/R\$/)).toBeInTheDocument();
	});

	it("mostra consulta cancelada, não pagamento confirmado, quando a consulta foi cancelada", () => {
		const canceled: AppointmentResponse = {
			...baseAppointment,
			status: "CANCELED",
			paymentStatus: "PAID",
		};
		render(<AppointmentPaymentSection appointment={canceled} />);
		expect(screen.getByText("Consulta cancelada")).toBeInTheDocument();
		expect(screen.queryByText("Pagamento confirmado")).not.toBeInTheDocument();
	});
});
