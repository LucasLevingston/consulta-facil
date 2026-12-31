"use client";

import { AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { getReturnTarget } from "@/components/billing/get-return-target";
import { PaymentResult } from "@/components/billing/payment-result";
import { usePaymentConfirmation } from "./use-payment-confirmation";

export function BillingSuccessContent() {
	const params = useSearchParams();
	const appointmentId = params.get("appointmentId");
	const {
		data: state,
		isPending,
		isError,
	} = usePaymentConfirmation(appointmentId, params.get("planId"));
	const target = getReturnTarget(appointmentId);

	if (state === "canceled") {
		return (
			<PaymentResult
				icon={
					<div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10">
						<AlertCircle className="h-10 w-10 text-red-500" />
					</div>
				}
				title="Consulta cancelada"
				description="Esta consulta foi cancelada."
				buttonLabel={target.label}
				buttonHref={target.href}
				buttonVariant="outline"
			/>
		);
	}

	if (state === "confirmed") {
		return (
			<PaymentResult
				icon={
					<div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10">
						<CheckCircle2 className="h-10 w-10 text-green-500" />
					</div>
				}
				title="Pagamento confirmado!"
				description={
					appointmentId
						? "O pagamento da sua consulta foi confirmado."
						: "Seu plano foi ativado com sucesso."
				}
				buttonLabel={target.label}
				buttonHref={target.href}
			/>
		);
	}

	const failedToCheck = isError && state === undefined;
	const Icon = failedToCheck ? AlertCircle : Clock;

	return (
		<PaymentResult
			icon={
				<div className="flex h-20 w-20 items-center justify-center rounded-full bg-yellow-500/10">
					<Icon className="h-10 w-10 text-yellow-500" />
				</div>
			}
			title={
				isPending
					? "Verificando pagamento..."
					: failedToCheck
						? "Não foi possível verificar o pagamento"
						: "Pagamento em processamento"
			}
			description={
				failedToCheck
					? "Atualize a página em instantes para consultar o status."
					: "A confirmação pode levar alguns minutos."
			}
			buttonLabel={target.label}
			buttonHref={target.href}
			buttonVariant="outline"
		/>
	);
}
