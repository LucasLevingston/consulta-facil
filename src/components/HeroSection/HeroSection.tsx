import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import Link from "next/link";
import { CustomButton } from "@/components/custom/custom-button";

const stats = [
	{ value: "10k+", label: "Consultas realizadas" },
	{ value: "500+", label: "Profissionais cadastrados" },
	{ value: "98%", label: "Satisfação" },
];

const trustItems = [
	"Sem filas",
	"Agendamento online",
	"Profissionais verificados",
];

export function HeroSection() {
	return (
		<section className="relative overflow-hidden border-b border-border bg-background">
			{/* Decorative gradient blobs */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-[0.07]"
				style={{
					background:
						"radial-gradient(circle at center, var(--brand-blue), var(--brand-navy))",
				}}
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute right-0 top-1/4 h-[300px] w-[300px] translate-x-1/2 rounded-full opacity-[0.05]"
				style={{
					background:
						"radial-gradient(circle at center, var(--brand-teal), transparent)",
				}}
			/>

			<div className="container relative mx-auto flex min-h-[90vh] flex-col items-center justify-center px-4 py-24 text-center">
				{/* Badge */}
				<div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground shadow-sm backdrop-blur-sm">
					<span className="flex h-1.5 w-1.5 rounded-full bg-primary" />
					Plataforma de saúde digital
				</div>

				{/* Headline */}
				<h1 className="mx-auto max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
					Agende consultas médicas{" "}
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

				{/* CTAs */}
				<div className="mt-10 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
					<Link href="/auth/register" className="w-full sm:w-auto">
						<CustomButton className="w-full gap-2 px-8 py-3 text-base shadow-lg shadow-primary/20 sm:w-auto">
							Criar conta grátis
							<ArrowRight className="h-4 w-4" />
						</CustomButton>
					</Link>
					<Link href="/auth/login" className="w-full sm:w-auto">
						<CustomButton
							variant="outline"
							className="w-full border-border/60 px-8 py-3 text-base sm:w-auto"
						>
							Entrar na conta
						</CustomButton>
					</Link>
				</div>

				{/* Trust signals */}
				<div className="mt-7 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
					{trustItems.map((item) => (
						<span key={item} className="flex items-center gap-1.5">
							<CheckCircle2 className="h-4 w-4 text-primary" />
							{item}
						</span>
					))}
				</div>

				{/* Social proof strip */}
				<div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
					<div className="flex -space-x-2">
						{[1, 2, 3, 4].map((i) => (
							<div
								key={i}
								className="h-8 w-8 rounded-full border-2 border-background bg-gradient-to-br from-primary/30 to-primary/60"
							/>
						))}
					</div>
					<div className="flex items-center gap-1">
						{[1, 2, 3, 4, 5].map((s) => (
							<Star
								key={s}
								className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
							/>
						))}
					</div>
					<span>
						<strong className="text-foreground">+10 mil</strong> pacientes
						satisfeitos
					</span>
				</div>

				{/* Stats grid */}
				<div className="mx-auto mt-20 grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-2xl border border-border bg-card shadow-sm sm:grid-cols-3">
					{stats.map((stat, i) => (
						<div
							key={stat.label}
							className={`flex flex-col items-center px-8 py-10 ${
								i < stats.length - 1
									? "border-b border-border sm:border-b-0 sm:border-r"
									: ""
							}`}
						>
							<h3
								className="text-4xl font-black tracking-tight"
								style={{
									backgroundImage:
										"linear-gradient(135deg, var(--brand-blue), var(--brand-navy))",
									WebkitBackgroundClip: "text",
									WebkitTextFillColor: "transparent",
									backgroundClip: "text",
								}}
							>
								{stat.value}
							</h3>
							<span className="mt-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
								{stat.label}
							</span>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
