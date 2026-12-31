/** Text for the days left in the free trial, in pt-BR. */
export function formatTrialDaysRemaining(days: number): string {
	if (days <= 0) return "Seu período de teste termina hoje";
	if (days === 1) return "Período de teste: 1 dia restante";
	return `Período de teste: ${days} dias restantes`;
}
