import { describe, expect, it } from "vitest";
import { buildSuccessMessage } from "./build-success-message";

describe("buildSuccessMessage", () => {
	it("returns WhatsApp activated message", () => {
		expect(buildSuccessMessage({ whatsappNotificationsEnabled: true })).toBe(
			"Avisos pelo WhatsApp ativados.",
		);
	});

	it("returns WhatsApp deactivated message", () => {
		expect(buildSuccessMessage({ whatsappNotificationsEnabled: false })).toBe(
			"Avisos pelo WhatsApp desativados.",
		);
	});

	it("returns email activated message", () => {
		expect(buildSuccessMessage({ emailNotificationsEnabled: true })).toBe(
			"Avisos por e-mail ativados.",
		);
	});

	it("returns email deactivated message", () => {
		expect(buildSuccessMessage({ emailNotificationsEnabled: false })).toBe(
			"Avisos por e-mail desativados.",
		);
	});

	it("returns generic message when no specific field set", () => {
		expect(buildSuccessMessage({})).toBe("Preferências salvas.");
	});

	it("prefers WhatsApp message over email when both provided", () => {
		expect(
			buildSuccessMessage({
				whatsappNotificationsEnabled: true,
				emailNotificationsEnabled: false,
			}),
		).toBe("Avisos pelo WhatsApp ativados.");
	});
});
