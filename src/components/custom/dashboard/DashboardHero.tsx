"use client";

import { ProfessionalHeroSubtitle } from "./ProfessionalHeroSubtitle";

interface Props {
	firstName: string;
	heroLabel: string;
	isProfessional: boolean;
	isPatient: boolean;
	isAdmin: boolean;
}

export function DashboardHero({
	firstName,
	heroLabel,
	isProfessional,
	isPatient,
	isAdmin,
}: Props) {
	return (
		<div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/15 via-primary/5 to-secondary/10 p-6 shadow-sm sm:p-8">
			<div className="pointer-events-none absolute right-0 top-0 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
			<div className="pointer-events-none absolute bottom-0 left-0 h-40 w-40 rounded-full bg-secondary/15 blur-3xl" />
			<div className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-2xl" />
			<div className="relative z-10">
				<span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary ring-1 ring-primary/20">
					{heroLabel}
				</span>
				<h1 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
					Olá, {firstName}! 👋
				</h1>
				{isProfessional && <ProfessionalHeroSubtitle />}
				{isPatient && (
					<p className="mt-2 text-sm text-muted-foreground">
						O que você quer fazer hoje?
					</p>
				)}
				{isAdmin && (
					<p className="mt-2 text-sm text-muted-foreground">
						Acesso completo à plataforma.
					</p>
				)}
			</div>
		</div>
	);
}
