import type { Metadata } from "next";
import MagicLinkRequestContent from "@/components/auth/MagicLinkRequestContent";

export const metadata: Metadata = {
	title: "Acesso por link mágico",
	description: "Entre na sua conta ConsultaFácil sem senha.",
};

export default function MagicLinkPage() {
	return <MagicLinkRequestContent />;
}
