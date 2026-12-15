import type { Metadata } from "next";
import { PricingPlans } from "@/components/pricing/PricingPlans";

export const metadata: Metadata = {
	title: "Planos | ConsultaFácil",
	description:
		"Escolha o plano ideal para o seu consultório. 14 dias de teste grátis sem cartão de crédito.",
};

export default function PricingPage() {
	return (
		<main>
			<div className="pointer-events-none absolute inset-0 overflow-hidden">
				<div className="absolute left-1/2 top-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
				<div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
			</div>
			<PricingPlans />
		</main>
	);
}
