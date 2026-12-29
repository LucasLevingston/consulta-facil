import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/features/appointments", () => ({
	appointmentLifecycleRepository: {
		confirm: vi.fn().mockRejectedValue({
			response: { data: { message: "Consulta já cancelada" } },
		}),
		complete: vi.fn().mockRejectedValue(new Error("network")),
	},
}));
vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));

import { toast } from "sonner";
import { useCompleteAppointment } from "./use-complete-appointment";
import { useConfirmAppointment } from "./use-confirm-appointment";

function wrapper({ children }: { children: React.ReactNode }) {
	return createElement(
		QueryClientProvider,
		{ client: new QueryClient() },
		children,
	);
}

describe("appointment actions that fail", () => {
	it("shows the reason the API gave", async () => {
		const { result } = renderHook(() => useConfirmAppointment(), { wrapper });
		result.current.mutate("a-1");
		await waitFor(() =>
			expect(toast.error).toHaveBeenCalledWith("Consulta já cancelada"),
		);
	});

	it("falls back to a message in Portuguese", async () => {
		const { result } = renderHook(() => useCompleteAppointment(), { wrapper });
		result.current.mutate("a-1");
		await waitFor(() =>
			expect(toast.error).toHaveBeenCalledWith(
				"Não foi possível concluir a consulta.",
			),
		);
	});
});
