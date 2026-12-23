import type { Metadata } from "next";
import { ExamsView } from "./exams-view";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "Exames",
	description: "Visualize e gerencie suas solicitações de exames.",
};

export default function ExamsPage() {
	return <ExamsView />;
}
