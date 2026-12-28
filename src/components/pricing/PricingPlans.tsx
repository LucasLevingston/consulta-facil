"use client";

import { PublicPlans } from "./PublicPlans";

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
						7 dias de teste grátis em qualquer plano. Sem cartão de crédito.
					</p>
				</div>
				<PublicPlans />
				<p className="mt-8 text-center text-sm text-muted-foreground">
					Precisa de mais?{" "}
					<a
						href="mailto:contato@consultafacil.com.br"
						className="text-primary underline-offset-4 hover:underline"
					>
						Fale conosco
					</a>
				</p>
			</div>
		</section>
	);
}
