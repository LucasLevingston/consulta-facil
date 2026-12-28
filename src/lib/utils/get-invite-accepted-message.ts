/** Toast text after accepting an invite; a RECEPTIONIST_INVITE also gives the receptionist role. */
export function getInviteAcceptedMessage(type: string): string {
	return type === "RECEPTIONIST_INVITE"
		? "Você agora é recepcionista desta clínica!"
		: "Você entrou na clínica!";
}
