"use client";

import { Info } from "lucide-react";
import { useUserStore } from "@/features/auth";

/** Tells a patient that the plans on sale are not for them. */
export function PatientPlanNotice() {
	const { user } = useUserStore();

	if (user?.role !== "PATIENT") return null;

	return (
		<div
			role="status"
			className="flex items-start gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-4 text-sm"
		>
			<Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
			<p>
				Você não precisa de um plano para usar a plataforma como paciente. Os
				planos abaixo são para profissionais de saúde e clínicas.
			</p>
		</div>
	);
}
