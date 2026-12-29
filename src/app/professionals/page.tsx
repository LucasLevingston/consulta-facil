import type { Metadata } from "next";
import ProfessionalsContent from "@/components/custom/professionals-content";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "Encontre Profissionais de Saúde",
	description:
		"Busque psicólogos, nutricionistas, médicos, dentistas, fisioterapeutas e outros profissionais de saúde próximos a você. Agende consultas online com facilidade.",
	openGraph: {
		title: "Encontre Profissionais de Saúde | Saúde Fácil",
		description:
			"Busque profissionais de saúde próximos e agende consultas online.",
	},
};

export default function ProfissionaisPage() {
	return (
		<SuspenseBoundary>
			<ProfessionalsContent />
		</SuspenseBoundary>
	);
}
