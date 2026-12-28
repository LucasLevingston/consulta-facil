"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";
import { PricingCard } from "./PricingCard";
import { professionalPlans } from "./pricing.data";

export function PricingPlans() {
	const [isAnnual, setIsAnnual] = useState(false);

	return (
		<section className="py-20">
			<div className="container mx-auto px-4">
				<div className="mb-12 text-center">
					<h1 className="text-4xl font-black tracking-tight sm:text-5xl">
						Planos simples,{" "}
						<span className="bg-gradient-to-r from-primary via-sky-400 to-secondary bg-clip-text text-transparent">
							preços honestos
						</span>
					</h1>
					<p className="mt-4 text-lg text-muted-foreground">
						7 dias de teste grátis em qualquer plano. Sem cartão de crédito.
					</p>
					<div className="mt-8 inline-flex items-center gap-1 rounded-full border border-border bg-muted p-1">
						<button
							type="button"
							onClick={() => setIsAnnual(false)}
							className={cn(
								"rounded-full px-5 py-2 text-sm font-medium transition-colors",
								!isAnnual
									? "bg-background text-foreground shadow-sm"
									: "text-muted-foreground hover:text-foreground",
							)}
						>
							Mensal
						</button>
						<button
							type="button"
							onClick={() => setIsAnnual(true)}
							className={cn(
								"rounded-full px-5 py-2 text-sm font-medium transition-colors",
								isAnnual
									? "bg-background text-foreground shadow-sm"
									: "text-muted-foreground hover:text-foreground",
							)}
						>
							Anual
							<span className="ml-1.5 rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">
								-20%
							</span>
						</button>
					</div>
				</div>
				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
					{professionalPlans.map((plan) => (
						<PricingCard key={plan.tier} {...plan} isAnnual={isAnnual} />
					))}
				</div>
				<p className="mt-8 text-center text-sm text-muted-foreground">
					Precisa de mais?{" "}
					<a
						href={`mailto:${CONTACT_EMAIL}`}
						className="text-primary underline-offset-4 hover:underline"
					>
						Fale conosco
					</a>
				</p>
			</div>
		</section>
	);
}
