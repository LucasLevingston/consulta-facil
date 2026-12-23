import type { Metadata } from "next";
import { LaboratoriesPageView } from "./laboratories-page-view";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "Encontre Laboratórios",
	description:
		"Busque laboratórios de análises clínicas próximos a você. Agende exames com rapidez e praticidade.",
	openGraph: {
		title: "Encontre Laboratórios | ConsultaFácil",
		description: "Busque laboratórios próximos e agende seus exames online.",
	},
};

export default function LaboratoriesPage() {
	return <LaboratoriesPageView />;
}
