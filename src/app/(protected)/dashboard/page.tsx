"use client";

import { Dashboard } from "@/components/custom/dashboard";
import { useUserStore } from "@/features/auth";
import { getFirstName } from "@/lib/utils/get-first-name";

export default function DashboardPage() {
	const { user } = useUserStore();
	const role = user?.role ?? "PATIENT";
	const firstName = getFirstName(user?.name) || "usuário";

	return <Dashboard firstName={firstName} userRole={role} />;
}
