"use client";

import { Wallet } from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/custom/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BILLING_NAV_SECTIONS } from "./billing-nav.constants";

export default function AdminBillingPage() {
	return (
		<div className="space-y-6 p-6">
			<PageHeader
				title="Módulo Financeiro"
				description="Gerencie pagamentos, planos e configurações de cobrança."
				icon={<Wallet className="h-6 w-6" />}
			/>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
				{BILLING_NAV_SECTIONS.map(
					({ href, icon: Icon, title, description }) => (
						<Link key={href} href={href}>
							<Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
								<CardHeader className="flex flex-row items-center gap-3 pb-2">
									<Icon className="h-5 w-5 text-primary" />
									<CardTitle className="text-base">{title}</CardTitle>
								</CardHeader>
								<CardContent>
									<p className="text-sm text-muted-foreground">{description}</p>
								</CardContent>
							</Card>
						</Link>
					),
				)}
			</div>
		</div>
	);
}
