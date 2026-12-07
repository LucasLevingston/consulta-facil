import { Suspense } from "react";

import { BillingSuccessContent } from "@/components/billing/billing-success-content";

export default function BillingSuccessPage() {
	return (
		<Suspense>
			<BillingSuccessContent />
		</Suspense>
	);
}
