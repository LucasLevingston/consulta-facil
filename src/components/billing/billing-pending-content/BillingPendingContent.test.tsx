import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockGet = vi.fn();

vi.mock("next/navigation", () => ({
	useSearchParams: () => ({ get: mockGet }),
}));

import { BillingPendingContent } from "./BillingPendingContent";

describe("BillingPendingContent", () => {
	it("volta para a consulta quando o pagamento é de consulta", () => {
		mockGet.mockReturnValue("a-1");
		render(<BillingPendingContent />);
		expect(screen.getByRole("link", { name: "Ver consulta" })).toHaveAttribute(
			"href",
			"/dashboard/appointments/a-1",
		);
	});

	it("mantém o destino de assinatura sem consulta", () => {
		mockGet.mockReturnValue(null);
		render(<BillingPendingContent />);
		expect(
			screen.getByRole("link", { name: "Voltar ao dashboard" }),
		).toHaveAttribute("href", "/dashboard");
	});
});
