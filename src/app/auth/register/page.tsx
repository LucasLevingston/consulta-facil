import type { Metadata } from "next";
import { RegisterView } from "./register-view";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "Criar conta",
	description:
		"Crie sua conta ConsultaFácil. Comece grátis por 7 dias, sem cartão de crédito.",
};

export default function RegisterPage() {
	return <RegisterView />;
}
