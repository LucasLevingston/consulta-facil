import { MapPin } from "lucide-react";
import type { ExamLabResponse } from "@/features/exams";

export function SlotLabAddress({
	lab,
}: {
	lab: Pick<ExamLabResponse, "address" | "city">;
}) {
	if (!lab.address && !lab.city) return null;
	return (
		<p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-0.5">
			<MapPin className="h-3.5 w-3.5 shrink-0" />
			{[lab.address, lab.city].filter(Boolean).join(", ")}
		</p>
	);
}
