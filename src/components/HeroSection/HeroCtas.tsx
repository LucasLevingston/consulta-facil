import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CustomButton } from "@/components/custom/custom-button";

export function HeroCtas() {
	return (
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
	);
}
