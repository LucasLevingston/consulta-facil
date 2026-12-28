"use client";

import { useApplicationStatus } from "@/components/professionals/hooks";
import { ConsultationPriceCard } from "@/components/services/consultation-price-card";
import { PaymentSettingsCard } from "@/components/services/payment-settings-card";
import { ServicesCard } from "@/components/services/services-card";

export function ServicesContent() {
	const { data: profile } = useApplicationStatus();
	const professionalId = profile?.id ?? "";

	return (
		<div className="space-y-6 max-w-3xl">
			{/* The cards copy the saved values into local state: remount once the profile arrives. */}
			<ConsultationPriceCard
				key={`price-${professionalId}`}
				consultationPrice={profile?.consultationPrice ?? null}
			/>
			<PaymentSettingsCard
				key={`payment-${professionalId}`}
				acceptedPaymentMethods={profile?.acceptedPaymentMethods ?? []}
				paymentTiming={profile?.paymentTiming ?? null}
			/>
			<ServicesCard professionalId={professionalId} />
		</div>
	);
}
