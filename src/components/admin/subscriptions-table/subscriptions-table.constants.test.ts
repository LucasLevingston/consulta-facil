import { describe, expect, it } from "vitest";
import {
	STATUS_CONFIG,
	USER_ROLE_LABELS,
} from "./subscriptions-table.constants";

describe("subscriptions-table.constants", () => {
	describe("STATUS_CONFIG", () => {
		it("define label e variant para o status ACTIVE", () => {
			expect(STATUS_CONFIG.ACTIVE).toEqual({
				label: "Ativa",
				variant: "default",
			});
		});

		it("define label e variant para o status PENDING", () => {
			expect(STATUS_CONFIG.PENDING).toEqual({
				label: "Pendente",
				variant: "secondary",
			});
		});

		it("define label e variant para o status CANCELLED", () => {
			expect(STATUS_CONFIG.CANCELLED).toEqual({
				label: "Cancelada",
				variant: "destructive",
			});
		});

		it("define label e variant para o status EXPIRED", () => {
			expect(STATUS_CONFIG.EXPIRED).toEqual({
				label: "Expirada",
				variant: "outline",
			});
		});

		it("não possui configuração para status desconhecidos", () => {
			expect(STATUS_CONFIG.UNKNOWN).toBeUndefined();
		});

		it("contém exatamente 4 status mapeados", () => {
			expect(Object.keys(STATUS_CONFIG)).toHaveLength(4);
		});
	});

	describe("USER_ROLE_LABELS", () => {
		it("mapeia cada UserRole da API para um rótulo em português", () => {
			expect(USER_ROLE_LABELS).toEqual({
				PATIENT: "Paciente",
				PROFESSIONAL: "Profissional",
				ADMIN: "Administrador",
				RECEPTIONIST: "Recepcionista",
			});
		});

		it("não possui rótulo para valores fora de UserRole", () => {
			expect(USER_ROLE_LABELS.CLINIC).toBeUndefined();
			expect(USER_ROLE_LABELS.LABORATORY).toBeUndefined();
		});
	});
});
