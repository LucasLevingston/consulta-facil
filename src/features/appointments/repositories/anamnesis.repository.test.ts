import { beforeEach, describe, expect, it, vi } from "vitest";

const mockGetAnamnesis = vi.hoisted(() => vi.fn());
const mockSaveAnamnesis = vi.hoisted(() => vi.fn());
const mockGetProntuario = vi.hoisted(() => vi.fn());
const mockSaveProntuario = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/anamnesis/anamnesis.api", () => ({
	anamnesisApi: {
		getAnamnesis: mockGetAnamnesis,
		saveAnamnesis: mockSaveAnamnesis,
		getProntuario: mockGetProntuario,
		saveProntuario: mockSaveProntuario,
	},
}));

import { anamnesisRepository } from "./anamnesis.repository";

describe("anamnesisRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("chama anamnesisApi.getAnamnesis com appointmentId", async () => {
		const appointmentId = "appt-123";
		mockGetAnamnesis.mockResolvedValue({ id: "anam-1" });

		await anamnesisRepository.getAnamnesis(appointmentId);

		expect(mockGetAnamnesis).toHaveBeenCalledWith(appointmentId);
	});

	it("retorna resposta de getAnamnesis", async () => {
		const mockResponse = { id: "anam-1", data: "test" };
		mockGetAnamnesis.mockResolvedValue(mockResponse);

		const result = await anamnesisRepository.getAnamnesis("appt-123");

		expect(result).toEqual(mockResponse);
	});

	it("retorna null quando getAnamnesis falha", async () => {
		mockGetAnamnesis.mockResolvedValue(null);

		const result = await anamnesisRepository.getAnamnesis("appt-123");

		expect(result).toBeNull();
	});

	it("chama saveAnamnesis com appointmentId e dados", async () => {
		const appointmentId = "appt-123";
		const data = { patientHistory: "test history" };
		mockSaveAnamnesis.mockResolvedValue({ id: "anam-1" });

		await anamnesisRepository.saveAnamnesis(appointmentId, data);

		expect(mockSaveAnamnesis).toHaveBeenCalledWith(appointmentId, data);
	});

	it("retorna resposta de saveAnamnesis", async () => {
		const mockResponse = { id: "anam-1", saved: true };
		mockSaveAnamnesis.mockResolvedValue(mockResponse);

		const result = await anamnesisRepository.saveAnamnesis("appt-123", {});

		expect(result).toEqual(mockResponse);
	});

	it("chama getProntuario com appointmentId", async () => {
		const appointmentId = "appt-123";
		mockGetProntuario.mockResolvedValue({ id: "pront-1" });

		await anamnesisRepository.getProntuario(appointmentId);

		expect(mockGetProntuario).toHaveBeenCalledWith(appointmentId);
	});

	it("retorna resposta de getProntuario", async () => {
		const mockResponse = { id: "pront-1", records: [] };
		mockGetProntuario.mockResolvedValue(mockResponse);

		const result = await anamnesisRepository.getProntuario("appt-123");

		expect(result).toEqual(mockResponse);
	});

	it("retorna null quando getProntuario falha", async () => {
		mockGetProntuario.mockResolvedValue(null);

		const result = await anamnesisRepository.getProntuario("appt-123");

		expect(result).toBeNull();
	});

	it("chama saveProntuario com appointmentId e dados", async () => {
		const appointmentId = "appt-123";
		const data = { diagnosis: "test" };
		mockSaveProntuario.mockResolvedValue({ id: "pront-1" });

		await anamnesisRepository.saveProntuario(appointmentId, data);

		expect(mockSaveProntuario).toHaveBeenCalledWith(appointmentId, data);
	});

	it("retorna resposta de saveProntuario", async () => {
		const mockResponse = { id: "pront-1", saved: true };
		mockSaveProntuario.mockResolvedValue(mockResponse);

		const result = await anamnesisRepository.saveProntuario("appt-123", {});

		expect(result).toEqual(mockResponse);
	});
});
