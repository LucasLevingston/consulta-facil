import type { Metadata } from "next";
import ForgotPasswordContent from "@/components/auth/ForgotPasswordContent";

export const metadata: Metadata = {
	title: "Recuperar senha",
	description: "Redefina a senha da sua conta Saúde Fácil.",
};

export default function ForgotPasswordPage() {
	return <ForgotPasswordContent />;
}
