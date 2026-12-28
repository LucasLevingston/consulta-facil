"use client";

import type { ControllerRenderProps } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { FormControl, FormLabel } from "@/components/ui/form";

// biome-ignore lint/suspicious/noExplicitAny: shared field component works with any form schema
type AnyField = ControllerRenderProps<any, string>;

interface Props {
	field: AnyField;
	label: string;
	disabled?: boolean;
}

export function FormFieldCheckbox({ field, label, disabled }: Props) {
	return (
		<div className="flex items-start gap-3">
			<FormControl>
				<Checkbox
					ref={field.ref}
					checked={!!field.value}
					onCheckedChange={(checked) => field.onChange(checked === true)}
					onBlur={field.onBlur}
					disabled={disabled}
				/>
			</FormControl>
			<FormLabel className="text-sm leading-snug">{label}</FormLabel>
		</div>
	);
}
