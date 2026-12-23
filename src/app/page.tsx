import type { Metadata } from "next";
import { BenefitsSection } from "@/components/BenefitsSection";
import { BottomCtaSection } from "@/components/BottomCtaSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";

export const metadata: Metadata = {
	title: "ConsultaFácil — Plataforma para Profissionais de Saúde",
	description:
		"Agenda online, prontuário eletrônico, telemedicina e gestão completa para profissionais e clínicas de saúde. Experimente grátis por 7 dias, sem cartão de crédito.",
	openGraph: {
		title: "ConsultaFácil — Plataforma para Profissionais de Saúde",
		description:
			"Agenda, prontuário, telemedicina e gestão para profissionais de saúde. 7 dias grátis.",
		url: "https://consulta-facil-next.vercel.app",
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
