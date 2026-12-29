import { UserRound } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function PatientNotFound() {
	return (
		<div className="flex flex-col items-center justify-center py-24 text-center gap-4">
			<UserRound className="h-12 w-12 text-muted-foreground/40" />
			<h2 className="text-xl font-semibold">Paciente não encontrado</h2>
			<p className="text-muted-foreground text-sm">
				O paciente que você está procurando não existe ou foi removido.
			</p>
			<Button variant="outline" asChild>
				<Link href="/dashboard/patients">Ver todos os pacientes</Link>
			</Button>
		</div>
	);
}
