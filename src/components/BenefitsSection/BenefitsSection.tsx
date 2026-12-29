import { Calendar, Shield, Stethoscope } from "lucide-react";

const benefits = [
	{
		icon: Stethoscope,
		title: "Especialistas verificados",
		desc: "Todos os profissionais passam por validação do registro no conselho profissional antes de serem listados na plataforma.",
		color: "from-blue-500/10 to-cyan-400/10",
		iconColor: "text-blue-500",
		iconBg: "bg-blue-500/10",
	},
	{
		icon: Calendar,
		title: "Agendamento 24/7",
		desc: "Marque consultas a qualquer hora e em qualquer lugar, sem depender de ligações ou filas.",
		color: "from-teal-500/10 to-emerald-400/10",
		iconColor: "text-teal-600",
		iconBg: "bg-teal-500/10",
	},
	{
		icon: Shield,
		title: "Segurança garantida",
		desc: "Seus dados de saúde protegidos em conformidade com a LGPD e com total privacidade.",
		color: "from-indigo-500/10 to-violet-400/10",
		iconColor: "text-indigo-500",
		iconBg: "bg-indigo-500/10",
	},
];

export function BenefitsSection() {
	return (
		<section className="border-b border-border py-24">
			<div className="container mx-auto px-4">
				<div className="mx-auto mb-16 max-w-2xl text-center">
					<span className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
						Benefícios
					</span>
					<h2 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
						Tudo que você precisa para{" "}
						<span
							className="bg-clip-text text-transparent"
							style={{
								backgroundImage:
									"linear-gradient(135deg, var(--brand-blue), var(--brand-mid))",
							}}
						>
							cuidar da sua saúde
						</span>
					</h2>
					<p className="mt-5 text-lg text-muted-foreground">
						Uma plataforma pensada para tornar o agendamento em saúde mais
						simples, rápido e seguro.
					</p>
				</div>

				<div className="grid gap-6 md:grid-cols-3">
					{benefits.map(
						({ icon: Icon, title, desc, color, iconColor, iconBg }) => (
							<div
								key={title}
								className={`group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${color} p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md`}
							>
								{/* Decorative corner accent */}
								<div
									aria-hidden="true"
									className="absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-20 blur-xl transition-opacity duration-300 group-hover:opacity-40"
									style={{
										background: "var(--brand-blue)",
									}}
								/>

								<div
									className={`relative mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
								>
									<Icon className="h-6 w-6" />
								</div>
								<h3 className="text-lg font-bold text-foreground">{title}</h3>
								<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
									{desc}
								</p>
							</div>
						),
					)}
				</div>
			</div>
		</section>
	);
}
