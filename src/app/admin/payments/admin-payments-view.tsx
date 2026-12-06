"use client";

import { useRouter } from "next/navigation";
import { Suspense, useEffect } from "react";
import { usePermission } from "@/components/auth/hooks";
import { AdminPaymentsContent } from "./admin-payments-content";

export function AdminPaymentsView() {
	const { can } = usePermission();
	const router = useRouter();

	useEffect(() => {
		if (!can("admin:access")) router.push("/dashboard");
	}, [can, router]);

	return (
		<Suspense>
			<AdminPaymentsContent />
		</Suspense>
	);
}
