import type { ComponentProps } from "react";
import type { ProfessionalResponse } from "@/features/professionals";

export interface ProfessionalComboboxTriggerProps
	extends Omit<ComponentProps<"button">, "disabled"> {
	selected: ProfessionalResponse | null | undefined;
	open: boolean;
	disabled: boolean;
	hasValue: boolean;
}
