import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/features/subscriptions", () => ({
	subscriptionsRepository: { getMy: vi.fn(), cancel: vi.fn() },
}));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

import { toast } from "sonner";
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

function renderIt() {
	const client = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={client}>
			<CancelSubscription />
		</QueryClientProvider>,
	);
}

async function confirmCancel() {
	await userEvent.click(
		await screen.findByRole("button", { name: "Cancelar assinatura" }),
	);
	expect(cancel).not.toHaveBeenCalled();
	await userEvent.click(
		screen.getByRole("button", { name: "Confirmar cancelamento" }),
	);
}

describe("CancelSubscription", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		getMy.mockResolvedValue(subscription);
		cancel.mockResolvedValue(undefined);
	});

	it("cancels only after the confirmation", async () => {
		renderIt();
		await confirmCancel();
		await waitFor(() => expect(cancel).toHaveBeenCalledTimes(1));
		await waitFor(() => expect(toast.success).toHaveBeenCalled());
	});

	it("shows the reason when the API refuses", async () => {
		cancel.mockRejectedValue({
			response: { data: { message: "Assinatura já expirou" } },
		});
		renderIt();
		await confirmCancel();
		await waitFor(() =>
			expect(toast.error).toHaveBeenCalledWith("Assinatura já expirou"),
		);
	});

	it("says when the cancellation is already scheduled", async () => {
		getMy.mockResolvedValue({ ...subscription, cancelAtPeriodEnd: true });
		renderIt();
		expect(await screen.findByRole("status")).toHaveTextContent("15/01/2027");
		expect(screen.queryByRole("button")).toBeNull();
	});

	it.each([
		null,
		{ ...subscription, planId: "free" },
		{ ...subscription, status: "EXPIRED" as const },
	])("offers nothing without a paid subscription (%#)", async (data) => {
		getMy.mockResolvedValue(data);
		renderIt();
		await waitFor(() => expect(getMy).toHaveBeenCalled());
		expect(screen.queryByRole("button")).toBeNull();
	});
});
