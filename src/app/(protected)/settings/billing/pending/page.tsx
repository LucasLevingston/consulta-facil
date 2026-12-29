import { Suspense } from "react";

import { BillingPendingContent } from "@/components/billing/billing-pending-content";

export default function BillingPendingPage() {
	return (
		<Suspense>
			<BillingPendingContent />
		</Suspense>
	);
}
