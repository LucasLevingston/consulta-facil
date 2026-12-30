"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/custom/page-header";
import { ChangePlanContent } from "@/components/custom/plans/change-plan-content";
import { PatientPlanNotice } from "@/components/custom/plans/patient-plan-notice";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";
import { Button } from "@/components/ui/button";

export function ChangePlanView() {
	return (
		<div className="space-y-6">
			<div className="flex items-center gap-3">
				<Button variant="ghost" size="icon" asChild>
					<Link href="/settings/billing" aria-label="Voltar para faturamento">
						<ArrowLeft className="h-4 w-4" />
					</Link>
				</Button>
				<PageHeader
					title="Trocar Plano"
					description="Escolha um novo plano para sua conta."
				/>
			</div>

			<PatientPlanNotice />

			<SuspenseBoundary>
				<ChangePlanContent />
			</SuspenseBoundary>
		</div>
	);
}
