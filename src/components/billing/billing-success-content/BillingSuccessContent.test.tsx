import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockGet = vi.fn();
const getById = vi.fn();
const getMy = vi.fn();

vi.mock("next/navigation", () => ({
	useSearchParams: () => ({ get: mockGet }),
}));
vi.mock("@/features/appointments", () => ({
	appointmentsRepository: { getById: (id: string) => getById(id) },
}));
vi.mock("@/features/subscriptions", () => ({
	subscriptionsRepository: { getMy: () => getMy() },
}));

import { BillingSuccessContent } from "./BillingSuccessContent";

function renderWith(params: Record<string, string>) {
	mockGet.mockImplementation((key: string) => params[key] ?? null);
	const client = new QueryClient();
	return render(
		<QueryClientProvider client={client}>
			<BillingSuccessContent />
		</QueryClientProvider>,
	);
}

describe("BillingSuccessContent", () => {
	beforeEach(() => vi.clearAllMocks());

	it("não confirma antes de a API responder", () => {
		getMy.mockReturnValue(new Promise(() => {}));
		renderWith({ planId: "pro" });
		expect(screen.getByText("Verificando pagamento...")).toBeInTheDocument();
		expect(screen.queryByText("Pagamento confirmado!")).not.toBeInTheDocument();
	});

	it("confirma o plano somente quando a assinatura está ativa nele", async () => {
		getMy.mockResolvedValue({ planId: "pro", status: "ACTIVE" });
		renderWith({ planId: "pro" });
		expect(
			await screen.findByText("Pagamento confirmado!"),
		).toBeInTheDocument();
		expect(
			screen.getByRole("link", { name: "Ir para o dashboard" }),
		).toHaveAttribute("href", "/dashboard");
	});

	it.each([
		["sem assinatura", null],
		["ainda no plano anterior", { planId: "free", status: "ACTIVE" }],
		["pendente", { planId: "pro", status: "PENDING" }],
	])("mostra em processamento quando %s", async (_name, subscription) => {
		getMy.mockResolvedValue(subscription);
		renderWith({ planId: "pro" });
		expect(
			await screen.findByText("Pagamento em processamento"),
		).toBeInTheDocument();
	});

	it("sem parâmetros não trata o plano gratuito como pago", async () => {
		getMy.mockResolvedValue({ planId: "free", status: "ACTIVE" });
		renderWith({});
		expect(
			await screen.findByText("Pagamento em processamento"),
		).toBeInTheDocument();
	});

	it("confirma a consulta paga e leva de volta a ela", async () => {
		getById.mockResolvedValue({ id: "a-1", paymentStatus: "PAID" });
		renderWith({ appointmentId: "a-1" });
		expect(
			await screen.findByText("O pagamento da sua consulta foi confirmado."),
		).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Ver consulta" })).toHaveAttribute(
			"href",
			"/dashboard/appointments/a-1",
		);
		expect(getMy).not.toHaveBeenCalled();
	});

	it("não confirma consulta com pagamento pendente", async () => {
		getById.mockResolvedValue({
			id: "a-1",
			paymentStatus: "PENDING_PAYMENT",
		});
		renderWith({ appointmentId: "a-1" });
		expect(
			await screen.findByText("Pagamento em processamento"),
		).toBeInTheDocument();
	});

	it("avisa quando não consegue consultar o status", async () => {
		getById.mockRejectedValue(new Error("500"));
		renderWith({ appointmentId: "a-1" });
		expect(
			await screen.findByText("Não foi possível verificar o pagamento"),
		).toBeInTheDocument();
	});

	it("mostra consulta cancelada, sem confirmar pagamento, mesmo se estiver paga", async () => {
		getById.mockResolvedValue({
			id: "a-1",
			status: "CANCELED",
			paymentStatus: "PAID",
		});
		renderWith({ appointmentId: "a-1" });
		expect(await screen.findByText("Consulta cancelada")).toBeInTheDocument();
		expect(screen.queryByText("Pagamento confirmado!")).not.toBeInTheDocument();
	});
});
