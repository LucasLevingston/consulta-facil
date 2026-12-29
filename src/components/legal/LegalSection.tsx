import type { LegalSectionProps } from "./LegalSection.types";

export function LegalSection({ title, children }: LegalSectionProps) {
	return (
		<section className="mt-8">
			<h2 className="text-xl font-bold">{title}</h2>
			<div className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground">
				{children}
			</div>
		</section>
	);
}
