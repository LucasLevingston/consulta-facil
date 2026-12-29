import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockGet = vi.fn();

vi.mock("next/navigation", () => ({
	useSearchParams: () => ({ get: mockGet }),
}));

import { BillingFailureContent } from "./BillingFailureContent";

describe("BillingFailureContent", () => {
	it("volta para a consulta quando o pagamento é de consulta", () => {
		mockGet.mockReturnValue("a-1");
		render(<BillingFailureContent />);
		expect(
			screen.getByRole("link", { name: "Tentar novamente" }),
		).toHaveAttribute("href", "/dashboard/appointments/a-1");
	});

	it("mantém o destino de assinatura sem consulta", () => {
		mockGet.mockReturnValue(null);
		render(<BillingFailureContent />);
		expect(
			screen.getByRole("link", { name: "Tentar novamente" }),
		).toHaveAttribute("href", "/settings/billing");
	});
});
