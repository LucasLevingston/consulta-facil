import type { PropsWithChildren } from "react";

import { SettingsSidebar } from "@/components/custom/sidebar/settings-sidebar";

export default function Layout({ children }: PropsWithChildren) {
	return (
		<div className="flex min-h-screen w-full flex-col">
			<main>
				<div className="mx-auto grid w-full min-w-0 grid-cols-1 items-start gap-6 md:grid-cols-[180px_1fr] lg:grid-cols-[250px_1fr]">
					<nav
						className="text-muted-foreground grid min-w-0 gap-4 text-sm"
						x-chunk="dashboard-04-chunk-0"
					>
						<SettingsSidebar />
					</nav>
					<div className="grid min-w-0 gap-6">
						<div className="min-w-0">{children}</div>
					</div>
				</div>
			</main>
		</div>
	);
}
