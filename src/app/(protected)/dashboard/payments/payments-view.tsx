"use client";

import { Suspense } from "react";
import { PaymentsContent } from "./payments-content";

export function PaymentsView() {
	return (
		<Suspense>
			<PaymentsContent />
		</Suspense>
	);
}
