import { CONTACT_EMAIL } from "@/lib/constants/site";
import { PublicPlanCards } from "./PublicPlanCards";

export function PricingPlans() {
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
						14 dias de teste para profissionais. Sem cartão de crédito.
					</p>
				</div>
				<PublicPlanCards />
				{CONTACT_EMAIL && (
					<p className="mt-8 text-center text-sm text-muted-foreground">
						Precisa de mais?{" "}
						<a
							href={`mailto:${CONTACT_EMAIL}`}
							className="text-primary underline-offset-4 hover:underline"
						>
							Fale conosco
						</a>
					</p>
				)}
			</div>
		</section>
	);
}
