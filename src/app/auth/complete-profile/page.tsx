"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ErrorState } from "@/components/custom/error-state/error-state";
import { Loading } from "@/components/custom/loading";
import PatientDetailsForm from "@/components/forms/PatientDetails/PatientDetailsForm";
import { Logo } from "@/components/logo";
import { useAuthStore, useUserStore } from "@/features/auth";

export default function CompleteProfilePage() {
	const router = useRouter();
	const { isAuthenticated } = useAuthStore();
	const { user, isLoading, loadUser } = useUserStore();

	useEffect(() => {
		if (!isAuthenticated) router.push("/auth/login");
	}, [isAuthenticated, router]);

	// Never render the form for a signed-out visitor, even with a stale user in the store.
	if (!isAuthenticated) return <Loading />;
	if (!user) {
		if (isLoading) return <Loading />;
		return (
			<ErrorState
				message="Não foi possível carregar seu cadastro."
				onRetry={() => void loadUser()}
			/>
		);
	}

	return (
		<div className="flex min-h-screen flex-col items-center px-4 py-10">
			<Logo className="mb-8" />
			<div className="w-full max-w-3xl rounded-2xl border border-border bg-card p-6 shadow-lg sm:p-8">
				<div className="mb-8 space-y-1">
					<h1 className="text-2xl font-bold text-foreground">
						Complete seu cadastro
					</h1>
					<p className="text-sm text-muted-foreground">
						Preencha suas informações para começar a agendar consultas.
					</p>
				</div>
				<PatientDetailsForm
					userId={user.id}
					userEmail={user.email}
					type="create"
					defaultData={{ name: user.name ?? "", cpf: user.cpf ?? "" }}
				/>
			</div>
		</div>
	);
}
