import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/api", () => ({
	api: {
		get: vi.fn(),
		post: vi.fn(),
		put: vi.fn(),
		delete: vi.fn(),
		defaults: { headers: { common: {} } },
	},
}));
vi.mock("@/lib/api/professionals/professional-applications.api", () => ({
	professionalApplicationsApi: {
		getPendingApplications: vi.fn(),
		getApplicationStatus: vi.fn(),
	},
}));
vi.mock("axios", async (importOriginal) => {
	const actual = await importOriginal<typeof import("axios")>();
	return {
		...actual,
		default: {
			...actual.default,
			isAxiosError: vi.fn((err) => err?.__isAxiosError === true),
		},
		isAxiosError: vi.fn((err) => err?.__isAxiosError === true),
	};
});

import axios from "axios";
import { professionalApplicationsApi } from "@/lib/api/professionals/professional-applications.api";
import { useApplicationStatus } from "./use-application-status";

const mockAppStatus = vi.mocked(
	professionalApplicationsApi.getApplicationStatus,
);
const mockIsAxiosError = vi.mocked(axios.isAxiosError);

function wrapper() {
	const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return ({ children }: { children: React.ReactNode }) =>
		createElement(QueryClientProvider, { client: qc }, children);
}

describe("useApplicationStatus", () => {
	beforeEach(() => vi.clearAllMocks());

	it("não dispara quando enabled=false (padrão)", () => {
		const { result } = renderHook(() => useApplicationStatus(), {
			wrapper: wrapper(),
		});
		expect(result.current.fetchStatus).toBe("idle");
		expect(mockAppStatus).not.toHaveBeenCalled();
	});

	it("não dispara quando enabled=false explícito", () => {
		const { result } = renderHook(() => useApplicationStatus(false), {
			wrapper: wrapper(),
		});
		expect(result.current.fetchStatus).toBe("idle");
		expect(mockAppStatus).not.toHaveBeenCalled();
	});

	it("busca status da aplicação quando enabled=true", async () => {
		mockAppStatus.mockResolvedValueOnce({
			id: "p-1",
			status: "PENDING",
		} as never);
		const { result } = renderHook(() => useApplicationStatus(true), {
			wrapper: wrapper(),
		});
		await waitFor(() =>
			expect(result.current.data).toEqual({ id: "p-1", status: "PENDING" }),
		);
	});

	it("retorna null quando a API responde com 404", async () => {
		const err = Object.assign(new Error("Not Found"), {
			__isAxiosError: true,
			response: { status: 404 },
		});
		mockAppStatus.mockRejectedValueOnce(err);
		mockIsAxiosError.mockReturnValue(true);

		const { result } = renderHook(() => useApplicationStatus(true), {
			wrapper: wrapper(),
		});
		await waitFor(() => expect(result.current.data).toBeNull());
	});
});
