"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { usePermission } from "@/components/auth/hooks";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";
import { useUserStore } from "@/store/useUserStore";
import { AdminPaymentsContent } from "./admin-payments-content";

export function AdminPaymentsView() {
	const { can } = usePermission();
	const { isLoading } = useUserStore();
	const router = useRouter();

	useEffect(() => {
		if (isLoading) return;
		if (!can("admin:access")) router.push("/dashboard");
	}, [can, router, isLoading]);

	return (
		<SuspenseBoundary>
			<AdminPaymentsContent />
		</SuspenseBoundary>
	);
}
