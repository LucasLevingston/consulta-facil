import type { Metadata } from "next";
import { Suspense } from "react";
import LoginContent from "@/components/auth/LoginContent";

export const metadata: Metadata = {
	title: "Entrar",
	description: "Entre na sua conta ConsultaFácil.",
};

export default function LoginPage() {
	return (
		<Suspense>
			<LoginContent />
		</Suspense>
	);
}
