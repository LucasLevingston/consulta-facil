"use client";

import { useGetMyProcedureRequests } from "@/components/procedure-requests/hooks";
import { useApplicationStatus } from "@/components/professionals/hooks";
import { ProfessionalView } from "./ProfessionalView";

export function ProfessionalRequestsView() {
	const { data: requests } = useGetMyProcedureRequests();
	const { data: profile } = useApplicationStatus();

	return (
		<ProfessionalView requests={requests} professionalId={profile?.id ?? ""} />
	);
}
