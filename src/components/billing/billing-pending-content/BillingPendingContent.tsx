"use client";

import { Clock } from "lucide-react";

import { useSearchParams } from "next/navigation";

import { getReturnTarget } from "@/components/billing/get-return-target";
import { PaymentResult } from "@/components/billing/payment-result";

export function BillingPendingContent() {
	const appointmentId = useSearchParams().get("appointmentId");
	const target = getReturnTarget(appointmentId);

	return (
		<PaymentResult
			icon={
				<div className="flex h-20 w-20 items-center justify-center rounded-full bg-yellow-500/10">
					<Clock className="h-10 w-10 text-yellow-500" />
				</div>
			}
			title="Pagamento em processamento"
			description="Seu pagamento está sendo processado. Você receberá uma confirmação em breve."
			buttonLabel={appointmentId ? target.label : "Voltar ao dashboard"}
			buttonHref={target.href}
			buttonVariant="outline"
		/>
	);
}
