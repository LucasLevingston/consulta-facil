"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

import AuthMobileLogo from "@/components/auth/AuthMobileLogo";
import { useLogin, useRegister } from "@/components/auth/hooks";
import { RegisterForm } from "@/components/forms/auth/registerForm";
import type { RegisterInput } from "@/features/auth";
import { claimPendingReferral } from "@/lib/utils/claim-pending-referral";
import { getApiErrorMessage } from "@/lib/utils/get-api-error-message";
import { savePendingReferral } from "@/lib/utils/save-pending-referral";

export function RegisterView() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const register = useRegister();
	const login = useLogin();
	const refCode = searchParams.get("ref");

	useEffect(() => {
		if (refCode) savePendingReferral(refCode);
	}, [refCode]);

	async function handleSubmit(data: RegisterInput) {
		try {
			await register.mutateAsync(data);
		} catch {
			// The API message (e.g. "User with email ... already exists") is in English: keep the pt-BR text.
			toast.error("Erro ao criar conta. Tente novamente.");
			return;
		}
		try {
			await login.mutateAsync({ email: data.email, password: data.password });
		} catch (error) {
			toast.error(
				getApiErrorMessage(
					error,
					"Conta criada, mas não foi possível entrar. Faça login para continuar.",
				),
			);
			router.push("/auth/login");
			return;
		}
		void claimPendingReferral();
		toast.success("Conta criada com sucesso!");
		router.push("/auth/complete-profile");
	}

	return (
		<div className="flex flex-1 flex-col items-center justify-center px-6 py-12 lg:px-12">
			<AuthMobileLogo />
			<div className="w-full max-w-sm space-y-8">
				<div className="space-y-2">
					<h2 className="text-2xl font-bold tracking-tight text-foreground">
						Criar conta
					</h2>
					<p className="text-sm text-muted-foreground">
						Comece gratuitamente, sem cartão de crédito
					</p>
				</div>

				<RegisterForm
					onSubmit={handleSubmit}
					isPending={register.isPending || login.isPending}
				/>
			</div>
		</div>
	);
}
