"use client";

import { Dashboard } from "@/components/custom/dashboard";
import { DashboardPageSkeleton } from "@/components/custom/dashboard/DashboardPageSkeleton";
import { ErrorState } from "@/components/custom/error-state/error-state";
import { useUserStore } from "@/features/auth";
import { getFirstName } from "@/lib/utils/get-first-name";

export default function DashboardPage() {
	const { user, error, loadUser } = useUserStore();

	if (!user) {
		if (!error) return <DashboardPageSkeleton />;
		return (
			<ErrorState
				message="Não foi possível carregar sua conta."
				onRetry={() => void loadUser()}
			/>
		);
	}

	const role = user.role ?? "PATIENT";
	const firstName = getFirstName(user.name) || "usuário";

	return <Dashboard firstName={firstName} userRole={role} />;
}
