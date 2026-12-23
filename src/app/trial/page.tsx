import type { Metadata } from "next";
import { TrialPage } from "./trial-page";

export const metadata: Metadata = {
	title: "7 dias grátis — sem cartão de crédito",
	description:
		"Teste o ConsultaFácil gratuitamente por 7 dias. Agenda inteligente, prontuário eletrônico, telemedicina integrada e muito mais. Sem cartão de crédito.",
	openGraph: {
		title: "7 dias grátis no ConsultaFácil — sem cartão de crédito",
		description:
			"Comece a usar hoje. Agenda online, prontuário, telemedicina e gestão completa para profissionais de saúde. Gratuito por 7 dias.",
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
		title: "7 dias grátis no ConsultaFácil",
		description:
			"Agenda online, prontuário, telemedicina. Sem cartão de crédito.",
		images: ["/assets/images/onboarding-img.png"],
	},
};

export default function Trial() {
	return <TrialPage />;
}
