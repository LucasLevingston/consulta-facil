import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/features/subscriptions", () => ({
	subscriptionsRepository: { getMy: vi.fn(), cancel: vi.fn() },
}));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

import { subscriptionsRepository } from "@/features/subscriptions";
import { CancelSubscription } from "./cancel-subscription";

const getMy = vi.mocked(subscriptionsRepository.getMy);
const cancel = vi.mocked(subscriptionsRepository.cancel);

const subscription = {
	id: "s1",
	planId: "pro",
	status: "ACTIVE" as const,
	expiresAt: "2027-01-15T12:00:00",
	cancelAtPeriodEnd: false,
	createdAt: "2026-12-15T12:00:00",
};

describe("CancelSubscription while pending", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		getMy.mockResolvedValue(subscription);
		// Never settles: keeps the mutation pending for the whole test.
		cancel.mockReturnValue(new Promise(() => {}));
	});

	it("sends the cancellation once when the confirm is double-clicked", async () => {
		render(
			<QueryClientProvider
				client={
					new QueryClient({ defaultOptions: { queries: { retry: false } } })
				}
			>
				<CancelSubscription />
			</QueryClientProvider>,
		);
		await userEvent.click(
			await screen.findByRole("button", { name: "Cancelar assinatura" }),
		);
		const confirm = screen.getByRole("button", {
			name: "Confirmar cancelamento",
		});
		await userEvent.dblClick(confirm);
		expect(cancel).toHaveBeenCalledTimes(1);
	});

	it("disables the trigger and shows the pending label", async () => {
		render(
			<QueryClientProvider
				client={
					new QueryClient({ defaultOptions: { queries: { retry: false } } })
				}
			>
				<CancelSubscription />
			</QueryClientProvider>,
		);
		await userEvent.click(
			await screen.findByRole("button", { name: "Cancelar assinatura" }),
		);
		await userEvent.click(
			screen.getByRole("button", { name: "Confirmar cancelamento" }),
		);
		const pending = await screen.findByRole("button", {
			name: "Cancelando...",
		});
		expect(pending).toBeDisabled();
		await userEvent.click(pending);
		expect(cancel).toHaveBeenCalledTimes(1);
	});
});
