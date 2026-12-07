"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { usePermission } from "@/components/auth/hooks";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";
import { AdminPaymentsContent } from "./admin-payments-content";

export function AdminPaymentsView() {
	const { can } = usePermission();
	const router = useRouter();

	useEffect(() => {
		if (!can("admin:access")) router.push("/dashboard");
	}, [can, router]);

	return (
		<SuspenseBoundary>
			<AdminPaymentsContent />
		</SuspenseBoundary>
	);
}
