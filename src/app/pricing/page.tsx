import type { Metadata } from "next";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = {
	title: "Planos e Preços",
	description:
		"Planos para profissionais de saúde autônomos e clínicas. A partir de R$ 0. 14 dias de teste para profissionais.",
	openGraph: {
		title: "Planos e Preços | Saúde Fácil",
		description:
			"Planos Gratuito, Essencial, Pro, Premium e Clínica. 14 dias de teste sem cartão.",
		url: `${SITE_URL}/pricing`,
	},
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
