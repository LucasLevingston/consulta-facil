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
		<div className="border-b border-border pb-6">
			<p className="mb-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
				{heroLabel}
			</p>
			<h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
				Olá, {firstName}!
			</h1>
			{isProfessional && <ProfessionalHeroSubtitle />}
			{isPatient && (
				<p className="mt-1 text-sm text-muted-foreground">
					O que você quer fazer hoje?
				</p>
			)}
			{isAdmin && (
				<p className="mt-1 text-sm text-muted-foreground">
					Acesso completo à plataforma.
				</p>
			)}
		</div>
	);
}
