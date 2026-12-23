import type { Metadata } from "next";
import { TrialPage } from "./trial-page";

export const metadata: Metadata = {
	title: "7 dias grátis | ConsultaFácil",
	description:
		"Teste o ConsultaFácil gratuitamente por 7 dias. Sem cartão de crédito. Agenda online, prontuário eletrônico, telemedicina e muito mais para profissionais de saúde.",
};

export default function Trial() {
	return <TrialPage />;
}
