import { ClipboardList, Search, UserCheck } from "lucide-react";

const steps = [
	{
		step: "01",
		icon: Search,
		title: "Encontre um profissional",
		desc: "Busque por especialidade, localização ou clínica. Veja perfis, avaliações e disponibilidade em tempo real.",
		accent: "from-blue-500 to-cyan-500",
	},
	{
		step: "02",
		icon: ClipboardList,
		title: "Escolha data e horário",
		desc: "Selecione o melhor horário disponível ou entre na fila de espera da clínica com um clique.",
		accent: "from-teal-500 to-emerald-500",
	},
	{
		step: "03",
		icon: UserCheck,
		title: "Compareça e seja atendido",
		desc: "Chegue na clínica, faça check-in digital e acompanhe sua posição na fila em tempo real.",
		accent: "from-indigo-500 to-violet-500",
	},
];

export function HowItWorksSection() {
	return (
		<section className="border-b border-border bg-muted/20 py-28">
			<div className="container mx-auto px-4">
				<div className="mx-auto mb-20 max-w-2xl text-center">
					<span className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-muted-foreground shadow-sm">
						Como funciona
					</span>
					<h2 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
						Agende em{" "}
						<span
							className="bg-clip-text text-transparent"
							style={{
								backgroundImage:
									"linear-gradient(135deg, var(--brand-blue), var(--brand-navy))",
							}}
						>
							3 passos simples
						</span>
					</h2>
					<p className="mt-5 text-lg text-muted-foreground">
						Do cadastro à consulta em menos de 2 minutos.
					</p>
				</div>

				<div className="relative mx-auto max-w-5xl">
					{/* Connector line (desktop) */}
					<div
						aria-hidden="true"
						className="absolute left-1/2 top-10 hidden h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-border to-transparent md:block"
					/>

					<div className="grid gap-8 md:grid-cols-3">
						{steps.map(({ step, icon: Icon, title, desc, accent }) => (
							<div
								key={step}
								className="group flex flex-col items-center text-center"
							>
								{/* Step circle */}
								<div
									className={`relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} shadow-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-xl`}
								>
									<Icon className="h-8 w-8 text-white" />
									<span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-background text-[10px] font-black text-foreground shadow-sm ring-1 ring-border">
										{step}
									</span>
								</div>

								<h3 className="text-lg font-bold text-foreground">{title}</h3>
								<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
									{desc}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
