import type { Metadata } from "next";
import { getFeatureFlags } from "@/config/features";
import { TrialPage } from "./trial-page";

const video = getFeatureFlags().video ? "telemedicina, " : "";

export const metadata: Metadata = {
	title: "14 dias grátis — sem cartão de crédito",
	description: `Teste o ConsultaFácil gratuitamente por 14 dias. Agenda inteligente, prontuário eletrônico, ${video}gestão e muito mais. Sem cartão de crédito.`,
	openGraph: {
		title: "14 dias grátis no ConsultaFácil — sem cartão de crédito",
		description: `Comece a usar hoje. Agenda online, prontuário, ${video}gestão completa para profissionais de saúde. Gratuito por 14 dias.`,
		url: "https://consulta-facil-next.vercel.app/trial",
		images: [
			{
				url: "/assets/images/onboarding-img.png",
				width: 1200,
				height: 630,
				alt: "ConsultaFácil — Plataforma para Profissionais de Saúde",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "14 dias grátis no ConsultaFácil",
		description: `Agenda online, prontuário, ${video}gestão. Sem cartão de crédito.`,
		images: ["/assets/images/onboarding-img.png"],
	},
};

export default function Trial() {
	return <TrialPage />;
}
