import { describe, expect, it } from "vitest";
import { getInviteAcceptedMessage } from "./get-invite-accepted-message";

describe("getInviteAcceptedMessage", () => {
	it("usa a mensagem de recepcionista para RECEPTIONIST_INVITE", () => {
		expect(getInviteAcceptedMessage("RECEPTIONIST_INVITE")).toBe(
			"Você agora é recepcionista desta clínica!",
		);
	});

	it("usa a mensagem de clínica para CLINIC_INVITE", () => {
		expect(getInviteAcceptedMessage("CLINIC_INVITE")).toBe(
			"Você entrou na clínica!",
		);
	});
});
