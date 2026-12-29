"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import type { ControllerRenderProps } from "react-hook-form";
import { CustomInput } from "@/components/custom/custom-input";
import { useFormField } from "@/components/ui/form";

// biome-ignore lint/suspicious/noExplicitAny: shared field component works with any form schema
type AnyField = ControllerRenderProps<any, string>;

interface Props {
	field: AnyField;
	placeholder: string | undefined;
	disabled?: boolean;
}

export function FormFieldPassword({ field, placeholder, disabled }: Props) {
	const { error, formItemId, formDescriptionId, formMessageId } =
		useFormField();
	const [showPassword, setShowPassword] = useState(false);
	return (
		// Skip FormControl (Radix Slot) — it would clone id onto the wrapper <div>
		// instead of the actual <input>, breaking getByLabel association.
		// We replicate FormControl's aria attrs manually on CustomInput.
		<div className="relative">
			<CustomInput
				id={formItemId}
				aria-describedby={
					!error ? formDescriptionId : `${formDescriptionId} ${formMessageId}`
				}
				aria-invalid={!!error}
				type={showPassword ? "text" : "password"}
				placeholder={placeholder}
				disabled={disabled}
				{...field}
			/>
			<button
				type="button"
				onClick={() => setShowPassword(!showPassword)}
				aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
				className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
			>
				{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
			</button>
		</div>
	);
}
