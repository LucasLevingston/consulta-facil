"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import type { QuickCard } from "./quick-card";

export function QuickAccessCard({
	title,
	description,
	href,
	icon: Icon,
	accent,
}: QuickCard) {
	return (
		<Link href={href} className="group block">
			<Card className="h-full border-border transition-colors hover:bg-muted/30">
				<CardContent className="flex items-center gap-4 p-5">
					<div
						className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${accent}`}
					>
						<Icon className="h-4 w-4" />
					</div>
					<div className="min-w-0 flex-1">
						<p className="text-sm font-medium text-foreground">{title}</p>
						<p className="mt-0.5 text-xs text-muted-foreground">
							{description}
						</p>
					</div>
					<ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/30 transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
				</CardContent>
			</Card>
		</Link>
	);
}
