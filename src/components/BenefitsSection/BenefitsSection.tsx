import { Calendar, Shield, Stethoscope } from "lucide-react";

const benefits = [
	{
		icon: Stethoscope,
		title: "Especialistas verificados",
		desc: "Todos os profissionais passam por validação de registro.",
	},
	{
		icon: Calendar,
		title: "Agendamento 24/7",
		desc: "Marque consultas a qualquer hora e em qualquer lugar.",
	},
	{
		icon: Shield,
		title: "Segurança garantida",
		desc: "Seus dados protegidos com total privacidade.",
	},
];

export function BenefitsSection() {
	return (
		<section className="border-b border-border py-20">
			<div className="container mx-auto px-4">
				<div className="mx-auto mb-14 max-w-2xl text-center">
					<span className="mb-3 inline-block text-xs font-medium uppercase tracking-widest text-primary">
						Benefícios
					</span>
					<h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
						Tudo que você precisa para cuidar da sua saúde
					</h2>
					<p className="mt-4 text-muted-foreground">
						Uma plataforma pensada para tornar o agendamento médico mais
						simples, rápido e seguro.
					</p>
				</div>

				<div className="grid gap-6 md:grid-cols-3">
					{benefits.map(({ icon: Icon, title, desc }) => (
						<div
							key={title}
							className="rounded-xl border border-border bg-card p-8 transition-colors hover:bg-muted/30"
						>
							<div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted text-muted-foreground">
								<Icon className="h-5 w-5" />
							</div>
							<h3 className="text-base font-semibold text-foreground">
								{title}
							</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								{desc}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
