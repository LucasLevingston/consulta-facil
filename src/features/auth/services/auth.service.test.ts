import { describe, expect, it } from "vitest";
import { PERMISSIONS } from "@/lib/constants/permissions";
import { hasPermission } from "./auth.service";

describe("auth.service", () => {
	describe("hasPermission", () => {
		it("retorna true quando o papel tem permissão", () => {
			const result = hasPermission("PATIENT", "appointment:schedule");
			expect(result).toBe(true);
		});

		it("retorna false quando o papel não tem permissão", () => {
			const result = hasPermission("PROFESSIONAL", "appointment:schedule");
			expect(result).toBe(false);
		});

		it("retorna true para ADMIN em qualquer permissão", () => {
			const result = hasPermission("ADMIN", "admin:access");
			expect(result).toBe(true);
		});

		it("lança erro quando a permissão não existe", () => {
			// @ts-expect-error - Testing invalid key
			expect(() => hasPermission("PATIENT", "invalid:key")).toThrow();
		});

		it("passa attrs para a regra de permissão", () => {
			// Ownership check: ADMIN should always pass
			const resultAdmin = hasPermission("ADMIN", "clinical-note:edit:own", {
				userId: "user-1",
				ownerId: "owner-1",
			});
			expect(resultAdmin).toBe(true);
		});

		it("retorna true para ownership quando userId === ownerId", () => {
			const result = hasPermission("PROFESSIONAL", "clinical-note:edit:own", {
				userId: "user-1",
				ownerId: "user-1",
			});
			expect(result).toBe(true);
		});

		it("retorna false para ownership quando userId !== ownerId", () => {
			const result = hasPermission("PROFESSIONAL", "clinical-note:edit:own", {
				userId: "user-1",
				ownerId: "user-2",
			});
			expect(result).toBe(false);
		});

		it("retorna true para ownership sem ownerId definido", () => {
			const result = hasPermission("PROFESSIONAL", "clinical-note:edit:own", {
				userId: "user-1",
			});
			expect(result).toBe(true);
		});

		it("suporta permissões com múltiplos papéis", () => {
			const allowPatientResult = hasPermission(
				"PATIENT",
				"appointment:view:own",
			);
			const allowProfessionalResult = hasPermission(
				"PROFESSIONAL",
				"appointment:view:own",
			);
			const allowAdminResult = hasPermission("ADMIN", "appointment:view:own");
			const denyReceptionistResult = hasPermission(
				"RECEPTIONIST",
				"appointment:view:own",
			);

			expect(allowPatientResult).toBe(true);
			expect(allowProfessionalResult).toBe(true);
			expect(allowAdminResult).toBe(true);
			expect(denyReceptionistResult).toBe(false);
		});

		it("retorna true para RECEPTIONIST em appointment:checkin", () => {
			const result = hasPermission("RECEPTIONIST", "appointment:checkin");
			expect(result).toBe(true);
		});

		it("retorna false para PATIENT em appointment:checkin", () => {
			const result = hasPermission("PATIENT", "appointment:checkin");
			expect(result).toBe(false);
		});

		it("retorna true para billing:view com PATIENT e PROFESSIONAL", () => {
			const patientResult = hasPermission("PATIENT", "billing:view");
			const professionalResult = hasPermission("PROFESSIONAL", "billing:view");
			const receptionistResult = hasPermission("RECEPTIONIST", "billing:view");

			expect(patientResult).toBe(true);
			expect(professionalResult).toBe(true);
			expect(receptionistResult).toBe(false);
		});
	});
});
