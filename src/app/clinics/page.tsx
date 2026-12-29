import type { Metadata } from "next";
import { ClinicsPageView } from "./clinics-page-view";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "Encontre Clínicas de Saúde",
	description:
		"Busque clínicas e consultórios de medicina, psicologia, nutrição, odontologia e outras áreas da saúde. Agende consultas e exames com facilidade.",
	openGraph: {
		title: "Encontre Clínicas de Saúde | Saúde Fácil",
		description: "Busque clínicas próximas e agende consultas e exames online.",
	},
};

export default function ClinicsPage() {
	return <ClinicsPageView />;
}
