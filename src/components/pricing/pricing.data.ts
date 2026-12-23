export type PlanData = {
	tier: string;
	name: string;
	monthlyPrice: number;
	annualPrice: number;
	features: string[];
	isPopular?: boolean;
	isClinic?: boolean;
};

export const plans: PlanData[] = [
	{
		tier: "FREE",
		name: "Gratuito",
		monthlyPrice: 0,
		annualPrice: 0,
		features: [
			"Até 10 consultas/mês",
			"Perfil público na plataforma",
			"Agenda online",
			"App mobile",
		],
	},
	{
		tier: "ESSENTIAL",
		name: "Essencial",
		monthlyPrice: 79.9,
		annualPrice: 63.92,
		features: [
			"Tudo do Gratuito",
			"Até 50 consultas/mês",
			"Prontuário eletrônico",
			"Lembretes automáticos por SMS/email",
			"Relatórios básicos",
			"Suporte por email",
		],
	},
	{
		tier: "PRO",
		name: "Pro",
		monthlyPrice: 149.9,
		annualPrice: 119.92,
		isPopular: true,
		features: [
			"Tudo do Essencial",
			"Até 200 consultas/mês",
			"Telemedicina (vídeo integrado)",
			"Prescrições digitais",
			"Anamnese com IA",
			"Relatórios avançados",
			"Suporte prioritário",
		],
	},
	{
		tier: "PREMIUM",
		name: "Premium",
		monthlyPrice: 249.9,
		annualPrice: 199.92,
		features: [
			"Tudo do Pro",
			"Consultas ilimitadas",
			"Gestão de convênios",
			"Fila de espera inteligente",
			"API de integração",
			"Gerente de conta dedicado",
		],
	},
	{
		tier: "CLINIC",
		name: "Clínica",
		monthlyPrice: 399.9,
		annualPrice: 319.92,
		isClinic: true,
		features: [
			"Tudo do Premium",
			"Até 5 profissionais incluídos",
			"R$ 59,90 por profissional adicional",
			"Dashboard administrativo completo",
			"Relatórios consolidados",
			"Regras de faturamento configuráveis",
			"Suporte 24/7",
			"SLA garantido",
		],
	},
];

export const professionalPlans = plans.filter((p) => !p.isClinic);
export const clinicPlan = plans.find((p) => p.isClinic);
