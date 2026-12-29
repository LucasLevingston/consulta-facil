"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUserStore } from "@/features/auth";
import { cn } from "@/lib/utils/cn";
import { navByRole } from "./bottom-nav.data";

export function BottomNav() {
	const { user } = useUserStore();
	const pathname = usePathname();

	if (!user) return null;

	const items = navByRole[user.role] ?? navByRole.PATIENT;

	const isActive = (url: string) =>
		url === "/dashboard" ? pathname === url : pathname.startsWith(url);

	return (
		<nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 pb-safe backdrop-blur-xl lg:hidden">
			<div className="flex items-center justify-around px-1 py-2">
				{items.map((item) => {
					const active = isActive(item.url);
					return (
						<Link
							key={item.url}
							href={item.url}
							className={cn(
								"flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl px-0.5 py-1.5 text-[10px] font-medium sm:text-xs transition-colors",
								active
									? "text-primary"
									: "text-muted-foreground hover:text-foreground",
							)}
						>
							<item.icon
								className={cn(
									"h-5 w-5 shrink-0 transition-transform",
									active && "scale-110",
								)}
							/>
							<span className="max-w-full truncate leading-tight">
								{item.title}
							</span>
						</Link>
					);
				})}
			</div>
		</nav>
	);
}
