import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants/site";
import { TrialPage } from "./trial-page";

export const metadata: Metadata = {
	title: "7 dias grátis — sem cartão de crédito",
	description:
		"Teste o Saúde Fácil gratuitamente por 7 dias. Agenda inteligente, prontuário eletrônico, telemedicina integrada e muito mais. Sem cartão de crédito.",
	openGraph: {
		title: "7 dias grátis no Saúde Fácil — sem cartão de crédito",
		description:
			"Comece a usar hoje. Agenda online, prontuário, telemedicina e gestão completa para profissionais de saúde. Gratuito por 7 dias.",
		url: `${SITE_URL}/trial`,
		images: [
			{
				url: "/assets/images/onboarding-img.png",
				width: 1200,
				height: 630,
				alt: "Saúde Fácil — Plataforma para Profissionais de Saúde",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "7 dias grátis no Saúde Fácil",
		description:
			"Agenda online, prontuário, telemedicina. Sem cartão de crédito.",
		images: ["/assets/images/onboarding-img.png"],
	},
};

export default function Trial() {
	return <TrialPage />;
}
