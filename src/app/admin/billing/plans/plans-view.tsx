"use client";

import { AdminPlansContent } from "@/components/admin/billing/plans/AdminPlansContent";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";

export function AdminPlansView() {
	return (
		<SuspenseBoundary>
			<AdminPlansContent />
		</SuspenseBoundary>
	);
}
