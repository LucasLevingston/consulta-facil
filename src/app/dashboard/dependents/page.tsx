import type { Metadata } from "next";
import { DependentsView } from "./dependents-view";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "Dependentes",
	description: "Gerencie os dependentes vinculados à sua conta.",
};

export default function DependentsPage() {
	return <DependentsView />;
}
