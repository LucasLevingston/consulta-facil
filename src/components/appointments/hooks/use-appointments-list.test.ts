import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/features/appointments", () => ({
	appointmentsRepository: {
		getAll: vi.fn(),
		getByPatient: vi.fn(),
		getByProfessional: vi.fn(),
	},
}));

import { appointmentsRepository } from "@/features/appointments";
import { useAllAdminAppointmentsList } from "./use-all-admin-appointments-list";
import { usePatientAppointmentsList } from "./use-patient-appointments-list";
import { useProfessionalAppointmentsList } from "./use-professional-appointments-list";

function page(ids: string[], number: number, totalPages: number) {
	return {
		content: ids.map((id) => ({ id })),
		totalElements: 3,
		totalPages,
		size: 2,
		number,
	};
}

function wrapper() {
	const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return ({ children }: { children: React.ReactNode }) =>
		createElement(QueryClientProvider, { client: qc }, children);
}

const twoPages = async (p: number) =>
	(p === 0 ? page(["a", "b"], 0, 2) : page(["c"], 1, 2)) as never;

describe("listas de consultas de todas as páginas", () => {
	beforeEach(() => vi.clearAllMocks());

	it("admin: junta todas as páginas", async () => {
		vi.mocked(appointmentsRepository.getAll).mockImplementation(twoPages);
		const { result } = renderHook(() => useAllAdminAppointmentsList(true), {
			wrapper: wrapper(),
		});
		await waitFor(() => expect(result.current.data).toHaveLength(3));
		expect(appointmentsRepository.getAll).toHaveBeenCalledWith(0, 100);
		expect(appointmentsRepository.getAll).toHaveBeenCalledWith(1, 100);
	});

	it("admin: não dispara quando desabilitado", () => {
		renderHook(() => useAllAdminAppointmentsList(false), {
			wrapper: wrapper(),
		});
		expect(appointmentsRepository.getAll).not.toHaveBeenCalled();
	});

	it("paciente: junta todas as páginas do usuário", async () => {
		vi.mocked(appointmentsRepository.getByPatient).mockImplementation(
			(_id, p) => twoPages(p),
		);
		const { result } = renderHook(() => usePatientAppointmentsList("u-1"), {
			wrapper: wrapper(),
		});
		await waitFor(() => expect(result.current.data).toHaveLength(3));
		expect(appointmentsRepository.getByPatient).toHaveBeenCalledWith(
			"u-1",
			1,
			100,
		);
	});

	it("profissional: junta todas as páginas e não dispara sem id", async () => {
		vi.mocked(appointmentsRepository.getByProfessional).mockImplementation(
			(_id, p) => twoPages(p),
		);
		const { result } = renderHook(
			() => useProfessionalAppointmentsList("prof-1"),
			{ wrapper: wrapper() },
		);
		await waitFor(() => expect(result.current.data).toHaveLength(3));

		const idle = renderHook(() => useProfessionalAppointmentsList(""), {
			wrapper: wrapper(),
		});
		expect(idle.result.current.fetchStatus).toBe("idle");
	});
});
