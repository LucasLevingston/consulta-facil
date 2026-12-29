"use client";

import { XCircle } from "lucide-react";

import { useSearchParams } from "next/navigation";

import { getReturnTarget } from "@/components/billing/get-return-target";
import { PaymentResult } from "@/components/billing/payment-result";

export function BillingFailureContent() {
	const appointmentId = useSearchParams().get("appointmentId");
	const target = getReturnTarget(appointmentId);

	return (
		<PaymentResult
			icon={
				<div className="flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
					<XCircle className="h-10 w-10 text-destructive" />
				</div>
			}
			title="Pagamento não concluído"
			description="Houve um problema com o seu pagamento. Nenhuma cobrança foi realizada."
			buttonLabel="Tentar novamente"
			buttonHref={appointmentId ? target.href : "/settings/billing"}
			buttonVariant="outline"
		/>
	);
}
