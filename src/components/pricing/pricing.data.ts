export type PlanData = {
	tier: string;
	name: string;
	monthlyPrice: number;
	annualPrice: number;
	features: string[];
	isPopular?: boolean;
};

export const plans: PlanData[] = [
	{
		tier: "FREE",
		name: "Gratuito",
		monthlyPrice: 0,
		annualPrice: 0,
		features: [
			"Agenda online",
			"Perfil profissional",
			"App mobile",
			"Até 15 consultas por mês",
		],
	},
	{
		tier: "STARTER",
		name: "Starter",
		monthlyPrice: 79.9,
		annualPrice: 63.92,
		features: [
			"Tudo do Gratuito",
			"Prontuário eletrônico",
			"Confirmação automática",
			"Relatórios básicos",
			"Até 50 consultas por mês",
		],
	},
	{
		tier: "PRO",
		name: "Pro",
		monthlyPrice: 149.9,
		annualPrice: 119.92,
		isPopular: true,
		features: [
			"Tudo do Starter",
			"Telemedicina",
			"Anamnese com IA",
			"Agendamento por voz",
			"Relatórios avançados",
			"Suporte prioritário",
			"Até 200 consultas por mês",
		],
	},
	{
		tier: "CLINIC",
		name: "Clínica",
		monthlyPrice: 399.9,
		annualPrice: 319.92,
		features: [
			"Tudo do Pro",
			"Múltiplos profissionais",
			"Dashboard administrativo",
			"API de integração",
			"Gerente de conta dedicado",
			"Consultas ilimitadas",
		],
	},
];
