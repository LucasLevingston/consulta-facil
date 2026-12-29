import { CheckCircle2 } from "lucide-react";
import { HeroBackground } from "./HeroBackground";
import { HeroCtas } from "./HeroCtas";

const trustItems = [
	"Sem filas",
	"Agendamento online",
	"Profissionais verificados",
];

export function HeroSection() {
	return (
		<section className="relative overflow-hidden border-b border-border bg-background">
			<HeroBackground />

			<div className="container relative mx-auto flex min-h-[90vh] flex-col items-center justify-center px-4 py-24 text-center">
				{/* Badge */}
				<div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground shadow-sm backdrop-blur-sm">
					<span className="flex h-1.5 w-1.5 rounded-full bg-primary" />
					Plataforma de saúde digital
				</div>

				{/* Headline */}
				<h1 className="mx-auto max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
					Agende atendimentos de saúde{" "}
					<span
						className="bg-clip-text text-transparent"
						style={{
							backgroundImage:
								"linear-gradient(135deg, var(--brand-blue), var(--brand-mid))",
						}}
					>
						em poucos segundos
					</span>
				</h1>

				{/* Subheadline */}
				<p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
					Conectamos você aos melhores profissionais da saúde com uma
					experiência{" "}
					<strong className="font-semibold text-foreground">
						rápida, moderna e segura
					</strong>
					.
				</p>

				<HeroCtas />

				{/* Trust signals */}
				<div className="mt-7 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
					{trustItems.map((item) => (
						<span key={item} className="flex items-center gap-1.5">
							<CheckCircle2 className="h-4 w-4 text-primary" />
							{item}
						</span>
					))}
				</div>
			</div>
		</section>
	);
}
