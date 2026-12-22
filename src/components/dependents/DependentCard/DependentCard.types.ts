import type { DependentResponse } from "@/lib/schemas/dependent/dependent-response.schema";

export interface DependentCardProps {
	dependent: DependentResponse;
	onEdit: (dep: DependentResponse) => void;
	onDelete: (id: string) => void;
	deleting: boolean;
}
