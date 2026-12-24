import { beforeEach, describe, expect, it, vi } from "vitest";

const mockRate = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/appointments/appointment-ratings.api", () => ({
	appointmentRatingsApi: {
		rate: mockRate,
	},
}));

import { appointmentRatingsRepository } from "./appointment-ratings.repository";

describe("appointmentRatingsRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("chama rate com id e dados", async () => {
		const appointmentId = "appt-123";
		const ratingData = { score: 5, comment: "Excelente" };
		mockRate.mockResolvedValue({ id: appointmentId, rated: true });

		await appointmentRatingsRepository.rate(appointmentId, ratingData);

		expect(mockRate).toHaveBeenCalledWith(appointmentId, ratingData);
	});

	it("retorna AppointmentResponse após rating", async () => {
		const mockResponse = {
			id: "appt-123",
			status: "completed",
			rating: 5,
		};
		mockRate.mockResolvedValue(mockResponse);

		const result = await appointmentRatingsRepository.rate("appt-123", {
			score: 5,
		});

		expect(result).toEqual(mockResponse);
	});

	it("passa dados de rating corretos para API", async () => {
		const appointmentId = "appt-456";
		const ratingData = { score: 4, comment: "Bom atendimento" };
		mockRate.mockResolvedValue({ id: appointmentId });

		await appointmentRatingsRepository.rate(appointmentId, ratingData);

		expect(mockRate).toHaveBeenCalledWith(appointmentId, ratingData);
	});

	it("suporta diferentes scores", async () => {
		mockRate.mockResolvedValue({ rated: true });

		for (let score = 1; score <= 5; score++) {
			await appointmentRatingsRepository.rate("appt-123", { score });
			expect(mockRate).toHaveBeenCalledWith("appt-123", { score });
		}

		expect(mockRate).toHaveBeenCalledTimes(5);
	});

	it("suporta comentários opcionais", async () => {
		mockRate.mockResolvedValue({ rated: true });

		await appointmentRatingsRepository.rate("appt-123", {
			score: 5,
			comment: "Profissional atencioso",
		});

		expect(mockRate).toHaveBeenCalledWith("appt-123", {
			score: 5,
			comment: "Profissional atencioso",
		});
	});

	it("retorna appointment com rating salvo", async () => {
		const appointmentId = "appt-789";
		const mockResponse = {
			id: appointmentId,
			status: "completed",
			ratingScore: 5,
			ratingComment: "Muito bom",
			ratedAt: "2026-12-24T10:00:00Z",
		};
		mockRate.mockResolvedValue(mockResponse);

		const result = await appointmentRatingsRepository.rate(appointmentId, {
			score: 5,
			comment: "Muito bom",
		});

		expect(result.id).toBe(appointmentId);
		expect(result.ratingScore).toBe(5);
	});

	it("trata erros da API corretamente", async () => {
		const error = new Error("API Error");
		mockRate.mockRejectedValue(error);

		await expect(
			appointmentRatingsRepository.rate("appt-123", { score: 5 }),
		).rejects.toThrow("API Error");
	});

	it("suporta múltiplos ratings sequenciais", async () => {
		mockRate.mockResolvedValue({ rated: true });

		await appointmentRatingsRepository.rate("appt-1", { score: 5 });
		await appointmentRatingsRepository.rate("appt-2", { score: 4 });
		await appointmentRatingsRepository.rate("appt-3", { score: 3 });

		expect(mockRate).toHaveBeenCalledTimes(3);
	});
});
