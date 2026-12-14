"use client";

import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { PaymentsContent } from "./payments-content";

function PaymentsSkeleton() {
	return (
		<div className="space-y-4">
			<Skeleton className="h-10 w-48" />
			<Skeleton className="h-24 w-full rounded-2xl" />
			<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				{Array.from({ length: 6 }).map((_, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
					<Skeleton key={i} className="h-24 rounded-2xl" />
				))}
			</div>
		</div>
	);
}

export function PaymentsView() {
	return (
		<Suspense fallback={<PaymentsSkeleton />}>
			<PaymentsContent />
		</Suspense>
	);
}
