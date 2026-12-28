import { Home } from "lucide-react";
import Link from "next/link";
import { CustomButton } from "@/components/custom/custom-button";
import "@/app/glitch.css";

export default function NotFound() {
	return (
		<div className=" flex items-center justify-center p-4 overflow-hidden">
			<div className="text-center space-y-8 max-w-2xl mx-auto">
				<div className="relative">
					<h1 className="text-9xl md:text-[12rem] font-black glitch-text select-none text-transparent">
						404
					</h1>
					<div
						aria-hidden="true"
						className="absolute inset-0 text-9xl md:text-[12rem] font-black glitch-text-shadow select-none text-foreground"
					>
						404
					</div>
					<div
						aria-hidden="true"
						className="absolute inset-0 text-9xl md:text-[12rem] font-black glitch-text-shadow-2 select-none text-foreground"
					>
						404
					</div>
				</div>

				<div className="space-y-4">
					<p className="text-xl md:text-2xl glitch-message font-extralight text-neutral-500">
						Página não encontrada
					</p>
				</div>

				<div className="pt-4">
					<CustomButton asChild size="lg">
						<Link href="/" className="flex items-center gap-2">
							<Home className="w-4 h-4 transition-transform group-hover:scale-110" />
							Voltar ao início
						</Link>
					</CustomButton>
					<Link
						href="/professionals"
						className="text-sm text-muted-foreground hover:underline mt-2 block"
					>
						Ver profissionais
					</Link>
				</div>

				<div className="absolute inset-0 pointer-events-none">
					<div className="glitch-line glitch-line-1"></div>
				</div>
			</div>
		</div>
	);
}
