import { Clock } from "lucide-react";
import { formatTrialDaysRemaining } from "./format-trial-days-remaining";

interface Props {
	daysRemaining: number;
}

export function SubscriptionTrialNotice({ daysRemaining }: Props) {
	return (
		<p className="flex items-center gap-2 text-sm text-muted-foreground">
			<Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
			{formatTrialDaysRemaining(daysRemaining)}
		</p>
	);
}
