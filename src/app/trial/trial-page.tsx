"use client";

import {
	ArrowRight,
	BarChart3,
	Calendar,
	CheckCircle2,
	Clock,
	FileText,
	Search,
	ShieldCheck,
	Star,
	Users,
	Video,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CustomButton } from "@/components/custom/custom-button";
import { PricingCard } from "@/components/pricing/PricingCard";
import { professionalPlans } from "@/components/pricing/pricing.data";
import { cn } from "@/lib/utils/cn";

const metrics = [
	{ value: "98%", label: "Satisfação dos pacientes" },
	{ value: "2 min", label: "Para agendar uma consulta" },
	{ value: "1.200+", label: "Profissionais ativos" },
	{ value: "5h", label: "Economizadas por semana" },
];

const features = [
	{
		icon: Calendar,
		title: "Agenda inteligente",
		description:
			"Gestão completa de horários com confirmações automáticas por SMS e email.",
	},
	{
		icon: FileText,
		title: "Prontuário digital",
		description:
			"Histórico completo do paciente acessível de qualquer lugar, com segurança.",
	},
	{
		icon: Video,
		title: "Telemedicina",
		description:
			"Consultas por vídeo integradas, sem necessidade de aplicativo extra.",
	},
];

const trialFeatures = [
	"Agenda online sem limites",
	"Prontuário eletrônico completo",
	"Telemedicina (vídeo integrado)",
	"Prescrições digitais",
	"Anamnese com IA",
	"Lembretes automáticos",
	"Relatórios avançados",
	"Suporte prioritário",
];

const trustBadges = [
	{ icon: ShieldCheck, label: "Sem cartão de crédito" },
	{ icon: CheckCircle2, label: "Cancele quando quiser" },
	{ icon: Star, label: "Suporte incluso" },
];

const mockProfiles = [
	{
		name: "Dra. Ana Ferreira",
		specialty: "Cardiologia",
		rating: 4.9,
		reviews: 142,
	},
	{
		name: "Dr. Carlos Lima",
		specialty: "Clínica Geral",
		rating: 4.8,
		reviews: 98,
	},
	{
		name: "Dra. Julia Nunes",
		specialty: "Dermatologia",
		rating: 5.0,
		reviews: 213,
	},
];

export function TrialPage() {
	const [isAnnual, setIsAnnual] = useState(false);

	return (
		<main className="overflow-x-hidden">
			{/* Hero */}
			<section className="relative border-b border-border bg-gradient-to-b from-background via-background to-muted/30">
				<div className="pointer-events-none absolute inset-0 overflow-hidden">
					<div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-primary/8 blur-3xl" />
					<div className="absolute right-0 top-1/3 h-64 w-64 rounded-full bg-sky-400/5 blur-3xl" />
				</div>

				<div className="container relative mx-auto px-4 py-24 text-center">
					<span className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-primary">
						Para profissionais de saúde
					</span>

					<h1 className="mx-auto max-w-3xl text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">
						7 dias grátis.{" "}
						<span className="bg-gradient-to-r from-primary via-sky-400 to-secondary bg-clip-text text-transparent">
							Sem cartão.
						</span>{" "}
						Comece hoje.
					</h1>

					<p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
						Junte-se a mais de 1.200 profissionais que já usam o ConsultaFácil
						para crescer e atender melhor.
					</p>

					<div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
						<Link href="/auth/register?trial=true">
							<CustomButton className="gap-2 px-8 py-6 text-base">
								Começar meu teste grátis
								<ArrowRight className="h-5 w-5" />
							</CustomButton>
						</Link>
					</div>

					<div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
						{trustBadges.map(({ icon: Icon, label }) => (
							<span key={label} className="flex items-center gap-1.5">
								<Icon className="h-4 w-4 text-primary" />
								{label}
							</span>
						))}
					</div>

					{/* Metrics */}
					<div className="mx-auto mt-20 grid max-w-3xl grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
						{metrics.map((m) => (
							<div
								key={m.label}
								className="flex flex-col items-center bg-background px-6 py-8"
							>
								<span className="text-3xl font-black text-foreground">
									{m.value}
								</span>
								<span className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
									{m.label}
								</span>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Be found by patients */}
			<section className="border-b border-border py-24">
				<div className="container mx-auto px-4">
					<div className="grid items-center gap-16 lg:grid-cols-2">
						<div>
							<span className="mb-4 inline-block text-xs font-medium uppercase tracking-widest text-primary">
								Visibilidade
							</span>
							<h2 className="text-3xl font-black tracking-tight sm:text-4xl">
								Seus pacientes já estão buscando profissionais aqui.
							</h2>
							<p className="mt-4 text-muted-foreground">
								Apareça para eles agora. Após criar seu perfil, você é listado
								imediatamente na busca de pacientes na plataforma — com
								avaliações, especialidade e disponibilidade em tempo real.
							</p>
							<ul className="mt-6 flex flex-col gap-3">
								{[
									"Perfil público com foto e especialidades",
									"Aparece nas buscas por cidade e especialidade",
									"Recebe agendamentos direto na agenda",
									"Avaliações dos pacientes visíveis",
								].map((item) => (
									<li key={item} className="flex items-start gap-2 text-sm">
										<CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
										{item}
									</li>
								))}
							</ul>
						</div>

						{/* Mock patient search */}
						<div className="rounded-2xl border border-border bg-card p-6 shadow-xl">
							<div className="mb-4 flex items-center gap-2 rounded-xl border border-border bg-muted px-4 py-3">
								<Search className="h-4 w-4 text-muted-foreground" />
								<span className="text-sm text-muted-foreground">
									Buscar cardiologista em São Paulo...
								</span>
							</div>
							<div className="flex flex-col gap-3">
								{mockProfiles.map((profile) => (
									<div
										key={profile.name}
										className="flex items-center gap-4 rounded-xl border border-border bg-background p-4 transition-colors hover:border-primary/30"
									>
										<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
											{profile.name.split(" ")[1]?.[0] ?? ""}
										</div>
										<div className="flex-1 min-w-0">
											<p className="text-sm font-semibold truncate">
												{profile.name}
											</p>
											<p className="text-xs text-muted-foreground">
												{profile.specialty}
											</p>
										</div>
										<div className="flex shrink-0 items-center gap-1 text-xs text-amber-500">
											<Star className="h-3.5 w-3.5 fill-current" />
											<span className="font-medium">{profile.rating}</span>
											<span className="text-muted-foreground">
												({profile.reviews})
											</span>
										</div>
									</div>
								))}
								<div className="rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 p-4 text-center text-sm text-primary">
									<Users className="mx-auto mb-1 h-5 w-5" />
									Seu perfil aparece aqui
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Features */}
			<section className="border-b border-border py-24">
				<div className="container mx-auto px-4">
					<div className="mb-14 text-center">
						<span className="mb-4 inline-block text-xs font-medium uppercase tracking-widest text-primary">
							Recursos
						</span>
						<h2 className="text-3xl font-black tracking-tight sm:text-4xl">
							Tudo que você precisa para crescer
						</h2>
					</div>
					<div className="grid gap-8 sm:grid-cols-3">
						{features.map(({ icon: Icon, title, description }) => (
							<div
								key={title}
								className="group rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
							>
								<div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/15">
									<Icon className="h-6 w-6 text-primary" />
								</div>
								<h3 className="text-lg font-bold">{title}</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{description}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Trial offer box */}
			<section className="relative border-b border-border bg-gradient-to-b from-primary/5 to-background py-24">
				<div className="container mx-auto px-4">
					<div className="mx-auto max-w-2xl rounded-3xl border border-primary/20 bg-card p-10 shadow-2xl shadow-primary/5 text-center">
						<span className="mb-4 inline-block rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
							Oferta especial
						</span>
						<h2 className="text-3xl font-black tracking-tight sm:text-4xl">
							7 dias para testar tudo,{" "}
							<span className="text-primary">sem compromisso</span>
						</h2>
						<p className="mt-3 text-muted-foreground">
							Acesso completo ao plano Pro durante o trial — sem custos.
						</p>

						<ul className="mx-auto mt-8 grid max-w-sm grid-cols-1 gap-2 text-left sm:grid-cols-2">
							{trialFeatures.map((item) => (
								<li key={item} className="flex items-start gap-2 text-sm">
									<CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
									{item}
								</li>
							))}
						</ul>

						<Link
							href="/auth/register?trial=true"
							className="mt-10 inline-block"
						>
							<CustomButton className="gap-2 px-10 py-6 text-base">
								Começar meu teste grátis
								<ArrowRight className="h-5 w-5" />
							</CustomButton>
						</Link>

						<p className="mt-4 text-xs text-muted-foreground">
							Após o trial, escolha o plano ideal ou cancele sem custo
						</p>

						<div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs text-muted-foreground">
							<span className="flex items-center gap-1">
								<ShieldCheck className="h-3.5 w-3.5 text-primary" />
								Sem cartão de crédito
							</span>
							<span className="flex items-center gap-1">
								<Clock className="h-3.5 w-3.5 text-primary" />
								Ativa em menos de 2 minutos
							</span>
							<span className="flex items-center gap-1">
								<BarChart3 className="h-3.5 w-3.5 text-primary" />
								Dados exportáveis
							</span>
						</div>
					</div>
				</div>
			</section>

			{/* Pricing preview */}
			<section className="border-b border-border py-24">
				<div className="container mx-auto px-4">
					<div className="mb-12 text-center">
						<span className="mb-4 inline-block text-xs font-medium uppercase tracking-widest text-primary">
							Planos
						</span>
						<h2 className="text-3xl font-black tracking-tight sm:text-4xl">
							Escolha o plano ideal{" "}
							<span className="bg-gradient-to-r from-primary via-sky-400 to-secondary bg-clip-text text-transparent">
								após o trial
							</span>
						</h2>
						<p className="mt-3 text-muted-foreground">
							Comece grátis e faça upgrade quando precisar.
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

					<p className="mt-6 text-center text-sm text-muted-foreground">
						Precisa de múltiplos profissionais?{" "}
						<Link
							href="/pricing"
							className="text-primary underline-offset-4 hover:underline"
						>
							Conheça o plano Clínica
						</Link>
					</p>
				</div>
			</section>

			{/* Final CTA */}
			<section className="relative overflow-hidden py-32">
				<div className="pointer-events-none absolute inset-0">
					<div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/5" />
					<div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
				</div>
				<div className="container relative mx-auto px-4 text-center">
					<h2 className="text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
						Pronto para começar?{" "}
						<span className="text-primary">E grátis por 7 dias.</span>
					</h2>
					<p className="mx-auto mt-4 max-w-md text-muted-foreground">
						Sem burocracia. Configure seu perfil em minutos e comece a receber
						agendamentos ainda hoje.
					</p>
					<div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
						<Link href="/auth/register?trial=true">
							<CustomButton className="gap-2 px-10 py-6 text-base">
								Começar meu teste grátis
								<ArrowRight className="h-5 w-5" />
							</CustomButton>
						</Link>
						<Link href="/pricing">
							<CustomButton
								variant="outline"
								className="gap-2 px-8 py-6 text-base"
							>
								Ver todos os planos
							</CustomButton>
						</Link>
					</div>
					<div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-sm text-muted-foreground">
						{trustBadges.map(({ icon: Icon, label }) => (
							<span key={label} className="flex items-center gap-1.5">
								<Icon className="h-4 w-4 text-primary" />
								{label}
							</span>
						))}
					</div>
				</div>
			</section>
		</main>
	);
}
