import type { UseFormReturn } from "react-hook-form";
import type {
	WalkInFormInput,
	WalkInFormValues,
} from "@/lib/schemas/appointment/walk-in-appointment.schema";

export type WalkInForm = UseFormReturn<
	WalkInFormInput,
	unknown,
	WalkInFormValues
>;
