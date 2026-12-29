"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { usePatientAppointments } from "@/components/appointments/hooks";
import { ErrorState } from "@/components/custom/error-state/error-state";
import { useMedicalRecords } from "@/components/patients/hooks";
import { Button } from "@/components/ui/button";
import { isNotFound } from "@/utils/is-not-found";
import type { PatientDetailContentProps } from "./PatientDetailContent.types";
import { PatientDetailSkeleton } from "./PatientDetailSkeleton";
import { PatientDetailTabs } from "./PatientDetailTabs";
import { PatientNotFound } from "./PatientNotFound";
import { PatientProfileCard } from "./PatientProfileCard";
import { PatientScoreCard } from "./PatientScoreCard";
import { usePatientProfile } from "./use-patient-profile";

const TABS = ["info", "prontuario", "consultas"] as const;
type Tab = (typeof TABS)[number];

export function PatientDetailContent({ id }: PatientDetailContentProps) {
	const router = useRouter();
	const searchParams = useSearchParams();
	const tab = searchParams.get("tab");
	const activeTab: Tab = TABS.includes(tab as Tab) ? (tab as Tab) : "info";

	const profileQuery = usePatientProfile(id);
	const appointmentsQuery = usePatientAppointments(id);
	const medicalQuery = useMedicalRecords(id);
	const { data: patient, isLoading: loadingProfile } = profileQuery;
	const { data: appointmentsPage, isLoading: loadingApps } = appointmentsQuery;
	const { data: medicalRecord, isLoading: loadingMedical } = medicalQuery;

	const isLoading = loadingProfile || loadingApps || loadingMedical;

	if (isLoading) return <PatientDetailSkeleton />;

	// An empty record on a failed request would read as "no history".
	const failed = [profileQuery, appointmentsQuery, medicalQuery].filter(
		(query) => query.isError && !isNotFound(query.error),
	);

	if (failed.length > 0) {
		return (
			<ErrorState
				message="Não foi possível carregar os dados do paciente."
				onRetry={() => {
					for (const query of failed) query.refetch();
				}}
			/>
		);
	}

	if (!patient) return <PatientNotFound />;

	const initials = patient.name
		? patient.name
				.split(" ")
				.map((n: string) => n[0])
				.join("")
				.slice(0, 2)
				.toUpperCase()
		: "PA";
	const appointments = appointmentsPage?.content ?? [];

	function setTab(tab: string) {
		const params = new URLSearchParams(searchParams.toString());
		params.set("tab", tab);
		router.replace(`?${params.toString()}`, { scroll: false });
	}

	return (
		<div className="max-w-3xl mx-auto space-y-6">
			<Button variant="ghost" size="sm" className="gap-2 -ml-2" asChild>
				<Link href="/dashboard/patients">
					<ArrowLeft className="h-4 w-4" />
					Voltar para pacientes
				</Link>
			</Button>
			<PatientProfileCard
				patient={patient}
				initials={initials}
				appointmentsCount={appointments.length}
			/>
			<PatientScoreCard appointments={appointments} />
			<PatientDetailTabs
				patient={patient}
				appointments={appointments}
				medicalRecord={medicalRecord}
				activeTab={activeTab}
				onTabChange={setTab}
			/>
		</div>
	);
}
