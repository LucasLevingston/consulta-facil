"use client";

import { Separator } from "@/components/ui/separator";
import type { PrescriptionListProps } from "./PrescriptionList.types";

export function PrescriptionList({ prescriptions }: PrescriptionListProps) {
	return (
		<ul className="space-y-3">
			{prescriptions.map((prescription, index) => (
				<li key={prescription.id}>
					{index > 0 && <Separator className="mb-3" />}
					<p className="text-xs text-muted-foreground mb-0.5">
						Emitida em{" "}
						{new Date(prescription.createdAt).toLocaleDateString("pt-BR")}
						{prescription.validUntil &&
							` · válida até ${new Date(`${prescription.validUntil}T00:00:00`).toLocaleDateString("pt-BR")}`}
					</p>
					<p className="text-sm whitespace-pre-line">
						{prescription.medications}
					</p>
					{prescription.instructions && (
						<p className="text-sm text-muted-foreground whitespace-pre-line">
							{prescription.instructions}
						</p>
					)}
					{prescription.pdfUrl && (
						<a
							href={prescription.pdfUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="text-sm text-primary underline"
						>
							Abrir PDF
						</a>
					)}
				</li>
			))}
		</ul>
	);
}
