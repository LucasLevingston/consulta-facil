import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/features/appointments", () => ({
	appointmentLifecycleRepository: {
		confirm: vi.fn().mockRejectedValue({
			response: { data: { message: "Consulta já cancelada" } },
		}),
		complete: vi.fn(),
	},
}));
vi.mock("@/components/auth/hooks", () => ({
	usePermission: () => ({ can: (p: string) => p === "appointment:confirm" }),
}));
vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));

import { toast } from "sonner";
import { AppointmentActions } from "./AppointmentActions";

describe("AppointmentActions when the API refuses", () => {
	it("warns only once, with the API reason", async () => {
		render(
			<QueryClientProvider client={new QueryClient()}>
				<AppointmentActions
					appointment={{ id: "a-1", status: "PENDING" } as never}
				/>
			</QueryClientProvider>,
		);
		await userEvent.click(screen.getByRole("button", { name: "Confirmar" }));
		await waitFor(() => expect(toast.error).toHaveBeenCalled());
		await new Promise((resolve) => setTimeout(resolve, 0));
		expect(vi.mocked(toast.error).mock.calls).toEqual([
			["Consulta já cancelada"],
		]);
	});
});
