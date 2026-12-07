import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";
import { SettingsPageView } from "./settings-page-view";

export const dynamic = "force-dynamic";

export default function SettingsPage() {
	return (
		<SuspenseBoundary>
			<SettingsPageView />
		</SuspenseBoundary>
	);
}
