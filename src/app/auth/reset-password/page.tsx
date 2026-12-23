import type { Metadata } from "next";
import { Suspense } from "react";
import { ResetPasswordContent } from "@/components/auth/reset-password/ResetPasswordContent";

export const metadata: Metadata = {
	title: "Redefinir senha",
	description: "Crie uma nova senha para sua conta ConsultaFácil.",
};

export default function ResetPasswordPage() {
	return (
		<Suspense>
			<ResetPasswordContent />
		</Suspense>
	);
}
