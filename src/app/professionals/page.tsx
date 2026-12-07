import ProfessionalsContent from "@/components/custom/professionals-content";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";

export const dynamic = "force-dynamic";

export default function ProfissionaisPage() {
	return (
		<SuspenseBoundary>
			<ProfessionalsContent />
		</SuspenseBoundary>
	);
}
