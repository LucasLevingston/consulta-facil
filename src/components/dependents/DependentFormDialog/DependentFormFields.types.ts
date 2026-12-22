import type { Control } from "react-hook-form";
import type { CreateDependentInput } from "@/lib/schemas/dependent/create-dependent.schema";

export interface DependentFormFieldsProps {
	control: Control<CreateDependentInput>;
}
