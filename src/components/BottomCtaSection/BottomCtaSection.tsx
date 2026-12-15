import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CustomButton } from "@/components/custom/custom-button";

export function BottomCtaSection() {
	return (
		<section className="py-24">
			<div className="container mx-auto flex flex-col items-center gap-6 px-4 text-center">
				<span className="inline-block text-xs font-medium uppercase tracking-widest text-primary">
					Comece agora
				</span>
				<h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
					Pronto para começar?
				</h2>
				<p className="max-w-xl text-muted-foreground">
					Junte-se a milhares de pacientes que já cuidam da saúde com mais
					praticidade.
				</p>
				<div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
					<Link href="/auth/register" className="w-full sm:w-auto">
						<CustomButton className="w-full gap-2 sm:w-auto">
							Criar conta grátis
							<ArrowRight className="h-4 w-4" />
						</CustomButton>
					</Link>
					<Link href="/professionals" className="w-full sm:w-auto">
						<CustomButton variant="outline" className="w-full sm:w-auto">
							Explorar profissionais
						</CustomButton>
					</Link>
				</div>
			</div>
		</section>
	);
}
