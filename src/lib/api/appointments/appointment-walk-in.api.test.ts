import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/api", () => ({
	api: { post: vi.fn() },
}));

import { api } from "@/config/api";
import { appointmentWalkInApi } from "./appointment-walk-in.api";

const mockPost = vi.mocked(api.post);

describe("appointmentWalkInApi.register", () => {
	beforeEach(() => vi.clearAllMocks());

	it("envia o corpo em POST /appointments/walk-in, sem CPF na URL", async () => {
		mockPost.mockResolvedValueOnce({
			data: {
				id: "a-1",
				patientName: "Paciente Fictício",
				professionalName: "Dra. Fictícia",
				performedAt: "2020-01-02T10:30:00",
				paymentStatus: "UNPAID",
			},
		} as never);

		const payload = {
			patientName: "Paciente Fictício",
			patientCpf: "52998224725",
			patientBirthDate: "1990-05-20",
			professionalId: "pro-1",
			performedAt: "2020-01-02T10:30:00",
			paymentStatus: "UNPAID" as const,
		};
		const result = await appointmentWalkInApi.register(payload);

		expect(mockPost).toHaveBeenCalledWith("/appointments/walk-in", payload);
		expect(mockPost.mock.calls[0][0]).not.toContain("52998224725");
		expect(result.id).toBe("a-1");
	});
});
