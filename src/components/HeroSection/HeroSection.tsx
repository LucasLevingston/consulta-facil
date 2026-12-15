import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { CustomButton } from "@/components/custom/custom-button";

const stats = [
	{ value: "10k+", label: "Consultas realizadas" },
	{ value: "500+", label: "Profissionais cadastrados" },
	{ value: "98%", label: "Satisfação" },
];

export function HeroSection() {
	return (
		<section className="border-b border-border">
			<div className="container mx-auto flex min-h-[88vh] flex-col items-center justify-center px-4 py-20 text-center">
				<span className="mb-6 inline-flex items-center rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
					Plataforma de saúde digital
				</span>

				<h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
					Agende consultas médicas{" "}
					<span className="text-primary">em poucos segundos</span>
				</h1>

				<p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
					Conectamos você aos melhores profissionais da saúde com uma
					experiência rápida, moderna e segura.
				</p>

				<div className="mt-10 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
					<Link href="/auth/register" className="w-full sm:w-auto">
						<CustomButton className="w-full gap-2 sm:w-auto">
							Criar conta grátis
							<ArrowRight className="h-4 w-4" />
						</CustomButton>
					</Link>
					<Link href="/auth/login" className="w-full sm:w-auto">
						<CustomButton variant="outline" className="w-full sm:w-auto">
							Entrar
						</CustomButton>
					</Link>
				</div>

				<div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-sm text-muted-foreground">
					{["Sem filas", "Agendamento online", "Profissionais verificados"].map(
						(item) => (
							<span key={item} className="flex items-center gap-1.5">
								<CheckCircle2 className="h-4 w-4 text-primary" />
								{item}
							</span>
						),
					)}
				</div>

				<div className="mx-auto mt-20 grid w-full max-w-3xl grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
					{stats.map((stat) => (
						<div
							key={stat.label}
							className="flex flex-col items-center bg-background px-6 py-8"
						>
							<h3 className="text-3xl font-bold text-foreground">
								{stat.value}
							</h3>
							<span className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
								{stat.label}
							</span>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
