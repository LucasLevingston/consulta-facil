import { MonitorCheck } from "lucide-react";
import PageHeader from "@/components/custom/page-header";
import { AwaitingCheckInPanel } from "@/components/reception/awaiting-panel";
import { CheckInPanel } from "@/components/reception/check-in-panel";
import { QueuePanel } from "@/components/reception/queue-panel";

export default function ReceptionPage() {
	return (
		<div className="space-y-6">
			<PageHeader
				title="Painel de Recepção"
				description="Gerencie check-ins e o fluxo de pacientes da clínica."
				icon={<MonitorCheck className="h-6 w-6" />}
			/>
			<div className="grid items-start gap-6 md:grid-cols-2">
				<AwaitingCheckInPanel />
				<QueuePanel />
				<CheckInPanel />
			</div>
		</div>
	);
}
