import { Suspense } from "react";

import { BillingFailureContent } from "@/components/billing/billing-failure-content";

export default function BillingFailurePage() {
	return (
		<Suspense>
			<BillingFailureContent />
		</Suspense>
	);
}
