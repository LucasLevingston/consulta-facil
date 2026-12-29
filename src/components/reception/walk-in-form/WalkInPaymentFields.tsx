"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	NativeSelect,
	NativeSelectOption,
} from "@/components/ui/native-select";
import type { WalkInForm } from "./walk-in-form.types";

export function WalkInPaymentFields({ form }: { form: WalkInForm }) {
	const { errors } = form.formState;
	const free = form.watch("paymentStatus") === "FREE";
	return (
		<>
			<div className="space-y-1">
				<Label htmlFor="paymentStatus">Pagamento *</Label>
				<NativeSelect id="paymentStatus" {...form.register("paymentStatus")}>
					<NativeSelectOption value="UNPAID">Não pago</NativeSelectOption>
					<NativeSelectOption value="PAID">Pago</NativeSelectOption>
					<NativeSelectOption value="PENDING_PAYMENT">
						Pagamento pendente
					</NativeSelectOption>
					<NativeSelectOption value="FREE">Gratuito</NativeSelectOption>
				</NativeSelect>
			</div>
			{!free && (
				<>
					<div className="space-y-1">
						<Label htmlFor="paymentAmount">Valor (R$) *</Label>
						<Input
							id="paymentAmount"
							inputMode="decimal"
							{...form.register("paymentAmount")}
						/>
						{errors.paymentAmount && (
							<p className="text-xs text-destructive">
								{errors.paymentAmount.message}
							</p>
						)}
					</div>
					<div className="space-y-1">
						<Label htmlFor="paymentMethod">Forma de pagamento</Label>
						<NativeSelect
							id="paymentMethod"
							{...form.register("paymentMethod")}
						>
							<NativeSelectOption value="">Não informada</NativeSelectOption>
							<NativeSelectOption value="CASH">Dinheiro</NativeSelectOption>
							<NativeSelectOption value="PIX">Pix</NativeSelectOption>
							<NativeSelectOption value="CARD">Cartão</NativeSelectOption>
							<NativeSelectOption value="HEALTH_PLAN">
								Convênio
							</NativeSelectOption>
							<NativeSelectOption value="OTHER">Outra</NativeSelectOption>
						</NativeSelect>
					</div>
				</>
			)}
		</>
	);
}
