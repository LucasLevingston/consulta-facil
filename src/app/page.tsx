import type { Metadata } from "next";
import { BenefitsSection } from "@/components/BenefitsSection";
import { BottomCtaSection } from "@/components/BottomCtaSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { getFeatureFlags } from "@/config/features";

const video = getFeatureFlags().video ? "telemedicina, " : "";

export const metadata: Metadata = {
	title: "ConsultaFácil — Plataforma para Profissionais de Saúde",
	description: `Agenda online, prontuário eletrônico, ${video}gestão completa para profissionais e clínicas de saúde. 14 dias de teste para profissionais, sem cartão de crédito.`,
	openGraph: {
		title: "ConsultaFácil — Plataforma para Profissionais de Saúde",
		description: `Agenda, prontuário, ${video}gestão para profissionais de saúde. 14 dias de teste.`,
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
