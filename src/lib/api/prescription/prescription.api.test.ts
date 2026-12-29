import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/api", () => ({
	api: { get: vi.fn(), post: vi.fn() },
}));

import { api } from "@/config/api";
import { prescriptionApi } from "./prescription.api";

const mockGet = vi.mocked(api.get);
const mockPost = vi.mocked(api.post);

const prescription = {
	id: "rx-1",
	appointmentId: "apt-1",
	professionalName: "Profissional Teste",
	patientName: "Paciente Teste",
	medications: "Dipirona 500mg",
	instructions: null,
	validUntil: "2027-01-31",
	pdfUrl: "https://example.com/rx-1.pdf",
	createdAt: "2026-12-29T10:00:00",
};

describe("prescriptionApi", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("issue", () => {
		it("envia POST /prescriptions com o appointmentId e campos opcionais limpos", async () => {
			mockPost.mockResolvedValueOnce({ data: prescription } as never);

			const result = await prescriptionApi.issue("apt-1", {
				medications: "  Dipirona 500mg  ",
				instructions: "   ",
				validUntil: "",
			});

			expect(mockPost).toHaveBeenCalledWith("/prescriptions", {
				appointmentId: "apt-1",
				medications: "Dipirona 500mg",
				instructions: undefined,
				validUntil: undefined,
			});
			expect(result).toEqual(prescription);
		});

		it("mantém instruções e validade quando preenchidas", async () => {
			mockPost.mockResolvedValueOnce({ data: prescription } as never);

			await prescriptionApi.issue("apt-1", {
				medications: "Dipirona 500mg",
				instructions: "Após as refeições",
				validUntil: "2027-01-31",
			});

			expect(mockPost).toHaveBeenCalledWith("/prescriptions", {
				appointmentId: "apt-1",
				medications: "Dipirona 500mg",
				instructions: "Após as refeições",
				validUntil: "2027-01-31",
			});
		});
	});

	describe("listByAppointment", () => {
		it("busca as receitas da consulta", async () => {
			mockGet.mockResolvedValueOnce({ data: [prescription] } as never);

			const result = await prescriptionApi.listByAppointment("apt-1");

			expect(mockGet).toHaveBeenCalledWith("/prescriptions/appointment/apt-1");
			expect(result).toEqual([prescription]);
		});
	});
});
