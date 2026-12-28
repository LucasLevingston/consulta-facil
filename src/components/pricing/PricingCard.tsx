import { Check } from "lucide-react";
import Link from "next/link";
import { CustomButton } from "@/components/custom/custom-button";
import type { Plan } from "@/components/custom/plans/types";
import { cn } from "@/lib/utils/cn";

type Props = {
	plan: Plan;
};

export function PricingCard({ plan }: Props) {
	const { title, totalPrice, period, features, highlight, isFree } = plan;

	return (
		<div
			className={cn(
				"flex flex-col rounded-3xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1",
				highlight
					? "border-primary/40 bg-primary/5 shadow-primary/10 hover:border-primary/60 hover:shadow-xl"
					: "border-border/60 bg-card/70 backdrop-blur-xl hover:border-primary/20 hover:shadow-xl",
			)}
		>
			{highlight && (
				<div className="mb-3 w-fit rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
					Mais popular
				</div>
			)}
			<h3 className="text-xl font-bold">{title}</h3>
			<div className="mt-4 flex items-end gap-1">
				{isFree ? (
					<span className="text-4xl font-extrabold text-primary">Grátis</span>
				) : (
					<>
						<span className="text-sm text-muted-foreground">R$</span>
						<span className="text-4xl font-extrabold">{totalPrice}</span>
						<span className="mb-1 text-sm text-muted-foreground">{period}</span>
					</>
				)}
			</div>
			<ul className="mt-6 flex flex-1 flex-col gap-2.5">
				{features.map((feature) => (
					<li key={feature} className="flex items-start gap-2 text-sm">
						<Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
						{feature}
					</li>
				))}
			</ul>
			<Link
				href={isFree ? "/auth/register" : "/auth/register?trial=true"}
				className="mt-6"
			>
				<CustomButton
					className="w-full"
					variant={highlight ? "default" : "outline"}
				>
					{isFree ? "Começar grátis" : "7 dias grátis"}
				</CustomButton>
			</Link>
		</div>
	);
}
