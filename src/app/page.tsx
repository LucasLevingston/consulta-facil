import type { Metadata } from "next";
import { BenefitsSection } from "@/components/BenefitsSection";
import { BottomCtaSection } from "@/components/BottomCtaSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = {
	title: "Saúde Fácil — Plataforma para Profissionais de Saúde",
	description:
		"Agenda online, prontuário eletrônico, telemedicina e gestão completa para profissionais e clínicas de saúde. Experimente grátis por 7 dias, sem cartão de crédito.",
	openGraph: {
		title: "Saúde Fácil — Plataforma para Profissionais de Saúde",
		description:
			"Agenda, prontuário, telemedicina e gestão para profissionais de saúde. 7 dias grátis.",
		url: SITE_URL,
	},
};

export default function Home() {
	return (
		<main>
			<HeroSection />
			<FeaturesSection />
			<BenefitsSection />
			<HowItWorksSection />
			<BottomCtaSection />
		</main>
	);
}
