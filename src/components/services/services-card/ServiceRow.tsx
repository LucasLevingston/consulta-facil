"use client";

import { Clock, Edit2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatBRL } from "@/utils/format-brl";
import type { ServiceRowProps } from "./ServiceRow.types";
import { useDeactivateService } from "./use-deactivate-service";

export function ServiceRow({ service, onEdit }: ServiceRowProps) {
	const { mutateAsync: deactivate, isPending } = useDeactivateService();

	async function handleDeactivate() {
		try {
			await deactivate(service.id);
			toast.success("Serviço removido.");
		} catch {
			toast.error("Erro ao remover serviço.");
		}
	}

	return (
		<div className="flex items-center justify-between border-b border-border py-3 last:border-0">
			<div className="min-w-0 flex-1 space-y-0.5">
				<div className="flex flex-wrap items-center gap-2">
					<span className="text-sm font-medium text-foreground">
						{service.name}
					</span>
					{service.requiresConsultation && (
						<Badge variant="secondary" className="text-xs">
							Requer consulta
						</Badge>
					)}
				</div>
				{service.description && (
					<p className="truncate text-xs text-muted-foreground">
						{service.description}
					</p>
				)}
				<div className="flex items-center gap-3 text-xs text-muted-foreground">
					<span className="tabular-nums">{formatBRL(service.price)}</span>
					<span className="flex items-center gap-1">
						<Clock className="h-3 w-3" />
						{service.durationMinutes} min
					</span>
				</div>
			</div>
			<div className="ml-4 flex shrink-0 items-center gap-1">
				<Button
					variant="ghost"
					size="icon"
					className="h-8 w-8 text-muted-foreground hover:text-foreground"
					onClick={onEdit}
				>
					<Edit2 className="h-3.5 w-3.5" />
				</Button>
				<Button
					variant="ghost"
					size="icon"
					className="h-8 w-8 text-muted-foreground hover:text-destructive"
					onClick={handleDeactivate}
					disabled={isPending}
				>
					<Trash2 className="h-3.5 w-3.5" />
				</Button>
			</div>
		</div>
	);
}
