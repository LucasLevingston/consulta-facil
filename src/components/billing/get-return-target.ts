export function getReturnTarget(appointmentId: string | null) {
	return appointmentId
		? {
				href: `/dashboard/appointments/${encodeURIComponent(appointmentId)}`,
				label: "Ver consulta",
			}
		: { href: "/dashboard", label: "Ir para o dashboard" };
}
