import { ArrowRight, Heart } from "lucide-react";
import Link from "next/link";
import { CustomButton } from "@/components/custom/custom-button";

export function BottomCtaSection() {
	return (
		<section className="relative overflow-hidden py-32">
			{/* Background gradient */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0"
				style={{
					background:
						"linear-gradient(135deg, color-mix(in oklch, var(--brand-blue) 6%, transparent), color-mix(in oklch, var(--brand-navy) 4%, transparent))",
				}}
			/>
			{/* Decorative blobs */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full opacity-[0.06] blur-3xl"
				style={{ background: "var(--brand-blue)" }}
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full opacity-[0.06] blur-3xl"
				style={{ background: "var(--brand-teal)" }}
			/>

			<div className="container relative mx-auto flex flex-col items-center gap-6 px-4 text-center">
				<div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-background shadow-sm">
					<Heart className="h-6 w-6 text-primary" />
				</div>

				<span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary">
					Comece agora
				</span>

				<h2 className="max-w-2xl text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
					Sua saúde merece{" "}
					<span
						className="bg-clip-text text-transparent"
						style={{
							backgroundImage:
								"linear-gradient(135deg, var(--brand-blue), var(--brand-mid))",
						}}
					>
						o melhor cuidado
					</span>
				</h2>

				<p className="max-w-xl text-lg text-muted-foreground">
					Junte-se a milhares de pacientes que já cuidam da saúde com mais
					praticidade. Crie sua conta grátis e agende sua primeira consulta
					hoje.
				</p>

				<div className="mt-2 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
					<Link href="/auth/register" className="w-full sm:w-auto">
						<CustomButton className="w-full gap-2 px-8 py-3 text-base shadow-lg shadow-primary/20 sm:w-auto">
							Criar conta grátis
							<ArrowRight className="h-4 w-4" />
						</CustomButton>
					</Link>
					<Link href="/professionals" className="w-full sm:w-auto">
						<CustomButton
							variant="outline"
							className="w-full border-border/60 px-8 py-3 text-base sm:w-auto"
						>
							Explorar profissionais
						</CustomButton>
					</Link>
				</div>

				<p className="text-xs text-muted-foreground">
					7 dias grátis · Sem cartão de crédito · Cancele quando quiser
				</p>
			</div>
		</section>
	);
}
