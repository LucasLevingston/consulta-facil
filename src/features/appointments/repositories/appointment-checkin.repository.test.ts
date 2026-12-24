import { beforeEach, describe, expect, it, vi } from "vitest";

const mockGetCheckInToken = vi.hoisted(() => vi.fn());
const mockCheckInByQr = vi.hoisted(() => vi.fn());
const mockGetQueue = vi.hoisted(() => vi.fn());
const mockCallPatient = vi.hoisted(() => vi.fn());

vi.mock("@/lib/api/appointments/appointment-checkin.api", () => ({
	appointmentCheckinApi: {
		getCheckInToken: mockGetCheckInToken,
		checkInByQr: mockCheckInByQr,
		getQueue: mockGetQueue,
		callPatient: mockCallPatient,
	},
}));

import { appointmentCheckinRepository } from "./appointment-checkin.repository";

describe("appointmentCheckinRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("chama getCheckInToken com appointmentId", async () => {
		const appointmentId = "appt-123";
		mockGetCheckInToken.mockResolvedValue({ token: "qr-token" });

		await appointmentCheckinRepository.getCheckInToken(appointmentId);

		expect(mockGetCheckInToken).toHaveBeenCalledWith(appointmentId);
	});

	it("retorna QrCheckInToken de getCheckInToken", async () => {
		const mockToken = { token: "abc123", expiresAt: "2026-01-01" };
		mockGetCheckInToken.mockResolvedValue(mockToken);

		const result =
			await appointmentCheckinRepository.getCheckInToken("appt-123");

		expect(result).toEqual(mockToken);
	});

	it("chama checkInByQr com token", async () => {
		const token = "qr-token-abc";
		mockCheckInByQr.mockResolvedValue({ id: "appt-1" });

		await appointmentCheckinRepository.checkInByQr(token);

		expect(mockCheckInByQr).toHaveBeenCalledWith(token);
	});

	it("retorna AppointmentResponse de checkInByQr", async () => {
		const mockAppointment = {
			id: "appt-1",
			status: "checked-in",
			time: "10:00",
		};
		mockCheckInByQr.mockResolvedValue(mockAppointment);

		const result = await appointmentCheckinRepository.checkInByQr("token");

		expect(result).toEqual(mockAppointment);
	});

	it("chama getQueue sem parâmetros", async () => {
		mockGetQueue.mockResolvedValue([]);

		await appointmentCheckinRepository.getQueue();

		expect(mockGetQueue).toHaveBeenCalledWith();
	});

	it("retorna array de AppointmentResponse de getQueue", async () => {
		const mockQueue = [
			{ id: "appt-1", status: "waiting" },
			{ id: "appt-2", status: "in-progress" },
		];
		mockGetQueue.mockResolvedValue(mockQueue);

		const result = await appointmentCheckinRepository.getQueue();

		expect(result).toEqual(mockQueue);
		expect(Array.isArray(result)).toBe(true);
	});

	it("retorna array vazio quando não há pacientes na fila", async () => {
		mockGetQueue.mockResolvedValue([]);

		const result = await appointmentCheckinRepository.getQueue();

		expect(result).toEqual([]);
		expect(result.length).toBe(0);
	});

	it("chama callPatient com appointmentId", async () => {
		const appointmentId = "appt-123";
		mockCallPatient.mockResolvedValue({ id: "appt-123", called: true });

		await appointmentCheckinRepository.callPatient(appointmentId);

		expect(mockCallPatient).toHaveBeenCalledWith(appointmentId);
	});

	it("retorna AppointmentResponse de callPatient", async () => {
		const mockResponse = {
			id: "appt-1",
			status: "called",
			patientName: "João",
		};
		mockCallPatient.mockResolvedValue(mockResponse);

		const result = await appointmentCheckinRepository.callPatient("appt-1");

		expect(result).toEqual(mockResponse);
	});

	it("suporta múltiplas chamadas consecutivas", async () => {
		mockGetQueue.mockResolvedValue([{ id: "appt-1", status: "waiting" }]);

		const result1 = await appointmentCheckinRepository.getQueue();
		expect(result1).toHaveLength(1);

		mockGetQueue.mockResolvedValue([]);
		const result2 = await appointmentCheckinRepository.getQueue();
		expect(result2).toHaveLength(0);
	});
});
