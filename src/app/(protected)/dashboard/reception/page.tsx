import { MonitorCheck, UserPlus } from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/custom/page-header";
import { AwaitingCheckInPanel } from "@/components/reception/awaiting-panel";
import { CheckInPanel } from "@/components/reception/check-in-panel";
import { QueuePanel } from "@/components/reception/queue-panel";
import { Button } from "@/components/ui/button";

export default function ReceptionPage() {
	return (
		<div className="space-y-6">
			<PageHeader
				title="Painel de Recepção"
				description="Gerencie check-ins e o fluxo de pacientes da clínica."
				icon={<MonitorCheck className="h-6 w-6" />}
			/>
			<div className="flex justify-end">
				<Button asChild>
					<Link href="/dashboard/reception/walk-in">
						<UserPlus className="h-4 w-4" />
						Atendimento avulso
					</Link>
				</Button>
			</div>
			<div className="grid items-start gap-6 md:grid-cols-2">
				<AwaitingCheckInPanel />
				<QueuePanel />
				<CheckInPanel />
			</div>
		</div>
	);
}
