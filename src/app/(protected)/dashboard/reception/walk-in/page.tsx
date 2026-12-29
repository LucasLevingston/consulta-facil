import { UserPlus } from "lucide-react";
import PageHeader from "@/components/custom/page-header";
import { WalkInForm } from "@/components/reception/walk-in-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function WalkInPage() {
	return (
		<div className="space-y-6">
			<PageHeader
				title="Atendimento avulso"
				description="Registre quem chegou sem consulta marcada."
				icon={<UserPlus className="h-6 w-6" />}
			/>
			<Card>
				<CardHeader>
					<CardTitle className="text-sm font-medium text-muted-foreground">
						Dados do atendimento
					</CardTitle>
				</CardHeader>
				<CardContent>
					<WalkInForm />
				</CardContent>
			</Card>
		</div>
	);
}
