import { FileCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ProfessionalResponse } from "@/features/professionals";
import { ProfessionalInfoRow } from "./ProfessionalInfoRow";

interface Props {
	professional: ProfessionalResponse;
}

export function ProfessionalContactCard({ professional }: Props) {
	return (
		<>
			<Card>
				<CardHeader>
					<CardTitle className="text-base">Informações profissionais</CardTitle>
				</CardHeader>
				<CardContent className="space-y-3">
					{professional.licenseNumber && (
						<ProfessionalInfoRow
							icon={FileCheck}
							label="Registro profissional"
							value={professional.licenseNumber}
						/>
					)}
				</CardContent>
			</Card>
			{professional.bio && (
				<Card>
					<CardHeader>
						<CardTitle className="text-base">Sobre</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
							{professional.bio}
						</p>
					</CardContent>
				</Card>
			)}
		</>
	);
}
