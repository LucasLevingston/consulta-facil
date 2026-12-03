"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";

import CustomFormField, {
	FormFieldType,
} from "@/components/custom/forms-components/custom-form-field";
import { CustomSubmitButton } from "@/components/custom/forms-components/custom-submit-button";
import { Form } from "@/components/ui/form";
import { type EmailInput, emailSchema } from "@/features/auth";
import type { ForgotPasswordFormProps } from "./ForgotPasswordForm.types";

export default function ForgotPasswordForm({
	onSubmit,
	isPending,
}: ForgotPasswordFormProps) {
	const form = useForm<EmailInput>({
		resolver: zodResolver(emailSchema),
		defaultValues: { email: "" },
	});
	const formRef = useRef<HTMLFormElement>(null);

	// Signal that React has hydrated and event handlers are attached.
	// Playwright tests wait for data-hydrated="true" instead of a fixed timeout.
	useEffect(() => {
		formRef.current?.setAttribute("data-hydrated", "true");
	}, []);

	async function handleSubmit(values: EmailInput) {
		await onSubmit(values.email);
	}

	return (
		<Form {...form}>
			<form
				ref={formRef}
				onSubmit={form.handleSubmit(handleSubmit)}
				className="space-y-4"
				noValidate
				data-testid="forgot-form"
			>
				<CustomFormField
					form={form}
					fieldType={FormFieldType.EMAIL}
					name="email"
					label="E-mail"
				/>

				<CustomSubmitButton
					form={form}
					submittingText="Enviando..."
					disabled={isPending}
				>
					Enviar instruções
				</CustomSubmitButton>
			</form>
		</Form>
	);
}
