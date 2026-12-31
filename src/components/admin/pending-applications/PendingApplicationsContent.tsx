"use client";

import { usePendingApplicationsList } from "@/components/professionals/hooks";
import { PendingApplicationCard } from "../pending-application-card";

export function PendingApplicationsContent() {
	const { data: applications } = usePendingApplicationsList();

	if (applications.length === 0) {
		return (
			<p className="text-sm text-muted-foreground py-4 text-center">
				Nenhuma solicitação pendente
			</p>
		);
	}

	return (
		<div className="space-y-3">
			{applications.map((professional) => (
				<PendingApplicationCard
					key={professional.id}
					professional={professional}
				/>
			))}
		</div>
	);
}
