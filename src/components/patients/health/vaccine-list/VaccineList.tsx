"use client";

import { Plus, Syringe, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { useDeleteVaccine } from "./use-delete-vaccine";
import { useVaccines } from "./use-vaccines";
import { VaccineDialog } from "./VaccineDialog";

export function VaccineList() {
	const { data: vaccines = [] } = useVaccines();
	const deleteVaccine = useDeleteVaccine();
	const [dialogOpen, setDialogOpen] = useState(false);

	function handleDelete(id: string) {
		deleteVaccine.mutate(id, {
			onSuccess: () => toast.success("Vacina removida."),
			onError: () => toast.error("Erro ao remover."),
		});
	}

	return (
		<>
			<Card>
				<CardHeader className="flex flex-row items-center justify-between">
					<div>
						<CardTitle className="text-base">Vacinas</CardTitle>
						<CardDescription>Registro de vacinas tomadas.</CardDescription>
					</div>
					<Button
						size="sm"
						variant="outline"
						onClick={() => setDialogOpen(true)}
						className="gap-1"
					>
						<Plus className="h-4 w-4" />
						Adicionar
					</Button>
				</CardHeader>
				<CardContent>
					{vaccines.length === 0 ? (
						<p className="text-sm text-muted-foreground text-center py-4">
							Nenhuma vacina registrada.
						</p>
					) : (
						<ul className="space-y-3">
							{vaccines.map((v) => (
								<li
									key={v.id}
									className="flex items-start justify-between gap-4 rounded-lg border p-3"
								>
									<div className="flex items-start gap-3">
										<Syringe className="mt-0.5 h-4 w-4 text-muted-foreground shrink-0" />
										<div>
											<p className="text-sm font-medium">
												{v.vaccineName}
												{v.doseNumber ? ` – ${v.doseNumber}` : ""}
											</p>
											{(v.administeredAt || v.notes) && (
												<p className="text-xs text-muted-foreground">
													{v.administeredAt ? v.administeredAt : ""}
													{v.notes
														? v.administeredAt
															? ` · ${v.notes}`
															: v.notes
														: ""}
												</p>
											)}
										</div>
									</div>
									<Button
										size="icon"
										variant="ghost"
										aria-label="Excluir vacina"
										className="h-7 w-7 text-destructive hover:text-destructive shrink-0"
										onClick={() => v.id && handleDelete(v.id)}
										disabled={deleteVaccine.isPending}
									>
										<Trash2 className="h-3.5 w-3.5" />
									</Button>
								</li>
							))}
						</ul>
					)}
				</CardContent>
			</Card>
			<VaccineDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
		</>
	);
}
