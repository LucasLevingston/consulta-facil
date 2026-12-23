"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import CustomFormField, {
	FormFieldType,
} from "@/components/custom/forms-components/custom-form-field";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";

// Definindo o schema de validação com Zod
const contactSchema = z.object({
	name: z.string().min(5, "Digite o nome"),
	email: z.string().email("Digite o email"),
	message: z.string().min(1, "Digite a mensagem"),
});

export function ContactSection() {
	const [isSubmitted, setIsSubmitted] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const form = useForm<z.infer<typeof contactSchema>>({
		resolver: zodResolver(contactSchema),
		defaultValues: {
			name: "",
			email: "",
			message: "",
		},
	});

	async function onSubmit(_values: z.infer<typeof contactSchema>) {
		setIsSubmitting(true);
		try {
			// Simulate API call with 1s delay
			await new Promise((resolve) => setTimeout(resolve, 1000));
			setIsSubmitted(true);
			form.reset();
		} finally {
			setIsSubmitting(false);
		}
	}

	return (
		<section className="w-full bg-gray-100 py-12 dark:bg-gray-800 md:py-24 lg:py-32">
			<div className="container px-4 md:px-6">
				<h2 className="mb-8 text-center text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
					Entre em Contato
				</h2>
				<div className="mx-auto max-w-md">
					{isSubmitted ? (
						<div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center dark:border-green-900 dark:bg-green-950">
							<p className="text-lg font-medium text-green-900 dark:text-green-100">
								Mensagem enviada! Entraremos em contato em breve.
							</p>
						</div>
					) : (
						<Form {...form}>
							<form
								className="space-y-4"
								onSubmit={form.handleSubmit(onSubmit)}
							>
								<CustomFormField
									name="name"
									fieldType={FormFieldType.INPUT}
									form={form}
								/>
								<CustomFormField
									name="email"
									fieldType={FormFieldType.INPUT}
									form={form}
								/>
								<CustomFormField
									name="message"
									fieldType={FormFieldType.TEXTAREA}
									form={form}
								/>

								<Button
									type="submit"
									className="w-full"
									disabled={isSubmitting}
									aria-busy={isSubmitting}
								>
									{isSubmitting ? "Enviando..." : "Enviar Mensagem"}
								</Button>
							</form>
						</Form>
					)}
				</div>
			</div>
		</section>
	);
}
