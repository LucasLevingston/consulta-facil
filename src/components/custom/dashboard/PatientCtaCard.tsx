"use client";

import { ArrowRight, BadgeCheck } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export function PatientCtaCard() {
	return (
		<Card className="border-border">
			<CardContent className="flex items-center gap-4 p-5">
				<div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
					<BadgeCheck className="h-4 w-4" />
				</div>
				<div className="flex-1">
					<Link
						href="/dashboard/become-professional"
						className="group flex items-center justify-between gap-2"
					>
						<div>
							<p className="text-sm font-medium text-foreground">
								É profissional de saúde?
							</p>
							<p className="text-xs text-muted-foreground">
								Cadastre-se como profissional de saúde e comece a atender
								pacientes.
							</p>
						</div>
						<ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/40 transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
					</Link>
				</div>
			</CardContent>
		</Card>
	);
}
