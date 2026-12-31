"use client";

import { CreditCard } from "lucide-react";
import { toast } from "sonner";
import { CustomButton } from "@/components/custom/custom-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { env } from "@/env";
import type { AppointmentPaymentSectionProps } from "./AppointmentPaymentSection.types";
import { useCreatePayment } from "./use-create-payment";

export function AppointmentPaymentSection({
	appointment,
}: AppointmentPaymentSectionProps) {
	const { mutateAsync: createPayment, isPending: creatingPayment } =
		useCreatePayment();

	if (appointment.paymentStatus === "PAID") {
		return (
			<Card className="border-green-200 bg-green-50 dark:bg-green-950/20">
				<CardContent className="py-3 flex items-center gap-2 text-sm text-green-700 dark:text-green-400">
					<CreditCard className="h-4 w-4" />
					{appointment.status === "CANCELED"
						? "Consulta cancelada"
						: "Pagamento confirmado"}
					{appointment.paymentAmount && (
						<span className="ml-auto font-medium">
							{new Intl.NumberFormat("pt-BR", {
								style: "currency",
								currency: "BRL",
							}).format(appointment.paymentAmount)}
						</span>
					)}
				</CardContent>
			</Card>
		);
	}

	if (
		appointment.status === "CANCELED" ||
		!env.NEXT_PUBLIC_ONLINE_PAYMENTS_ENABLED
	) {
		return null;
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
					<CreditCard className="h-4 w-4" />
					Pagamento antecipado
				</CardTitle>
			</CardHeader>
			<CardContent className="-mt-2 flex flex-col gap-3">
				<p className="text-sm text-muted-foreground">
					{appointment.paymentStatus === "PENDING_PAYMENT"
						? "Pagamento pendente. Conclua no link abaixo."
						: "Pague antecipadamente e garanta seu atendimento."}
				</p>
				<CustomButton
					size="sm"
					className="gap-2 w-fit"
					disabled={creatingPayment}
					onClick={async () => {
						try {
							const result = await createPayment({
								appointmentId: appointment.id,
							});
							window.open(result.checkoutUrl, "_blank");
						} catch {
							toast.error("Pagamento indisponível no momento.");
						}
					}}
				>
					<CreditCard className="h-4 w-4" />
					{creatingPayment ? "Processando..." : "Pagar consulta"}
				</CustomButton>
			</CardContent>
		</Card>
	);
}
