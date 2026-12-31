"use client";

import { useRouter } from "next/navigation";
import type { PropsWithChildren } from "react";
import { useEffect } from "react";
import { ErrorState } from "@/components/custom/error-state/error-state";
import { useUserStore } from "@/store/useUserStore";

export function AdminGuard({ children }: PropsWithChildren) {
	const { user, isLoading, error, loadUser } = useUserStore();
	const router = useRouter();

	useEffect(() => {
		// A failed load (network, 5xx) is not a signed-out visitor: keep the user here and offer a retry.
		if (isLoading || error) return;
		if (user && user.role !== "ADMIN") router.replace("/dashboard");
		if (!user) router.replace("/auth/login");
	}, [user, isLoading, error, router]);

	if (isLoading) return null;
	if (error && !user) {
		return (
			<ErrorState
				message="Não foi possível verificar seu acesso."
				onRetry={() => void loadUser()}
			/>
		);
	}
	if (user?.role !== "ADMIN") return null;

	return <>{children}</>;
}
