import type { DependentResponse } from "@/lib/schemas/dependent/dependent-response.schema";

export interface DependentFormDialogProps {
	open: boolean;
	onClose: () => void;
	editing?: DependentResponse | null;
}
