import type { Metadata } from "next";
import { ClinicsPageView } from "./clinics-page-view";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "Encontre Clínicas de Saúde",
	description:
		"Busque clínicas médicas, odontológicas e de saúde mental próximas a você. Agende consultas e exames com facilidade.",
	openGraph: {
		title: "Encontre Clínicas de Saúde | ConsultaFácil",
		description: "Busque clínicas próximas e agende consultas e exames online.",
	},
};

export default function ClinicsPage() {
	return <ClinicsPageView />;
}
