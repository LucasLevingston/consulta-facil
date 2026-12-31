"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTheme } from "next-themes";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";

import { CustomSubmitButton } from "@/components/custom/forms-components/custom-submit-button";
import { Form, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { RadioGroup } from "@/components/ui/radio-group";
import { themeFormSchema } from "@/lib/schemas/theme/theme-form.schema";
import { ThemeOption } from "./ThemeOption";
import { ThemePreview } from "./ThemePreview";

export function ThemeForm() {
	const { theme, setTheme } = useTheme();

	const form = useForm<z.infer<typeof themeFormSchema>>({
		resolver: zodResolver(themeFormSchema),
		// next-themes só conhece o tema no cliente; usar o valor dele no
		// defaultValues causa hydration mismatch. SSR e primeiro render usam
		// "light" e o valor real é aplicado depois da hidratação.
		defaultValues: {
			theme: "light",
		},
	});

	useEffect(() => {
		if (theme === "light" || theme === "dark") {
			form.setValue("theme", theme);
		}
	}, [theme, form]);

	const onSubmit = form.handleSubmit(async (data) => {
		setTheme(data.theme);
		toast.success("Sucesso", {
			description: `O tema foi alterado para: ${data.theme}`,
		});
	});

	return (
		<Form {...form}>
			<form onSubmit={onSubmit} className="space-y-6">
				<FormField
					control={form.control}
					name="theme"
					render={({ field }) => (
						<FormItem className="space-y-4">
							<FormMessage />
							<RadioGroup
								value={field.value}
								onValueChange={field.onChange}
								className="grid max-w-md grid-cols-2 gap-8 pt-2"
							>
								<ThemeOption
									value="light"
									label="Light"
									currentValue={field.value}
								>
									<ThemePreview variant="light" />
								</ThemeOption>

								<ThemeOption
									value="dark"
									label="Dark"
									currentValue={field.value}
								>
									<ThemePreview variant="dark" />
								</ThemeOption>
							</RadioGroup>
						</FormItem>
					)}
				/>

				<CustomSubmitButton form={form}>
					{form.formState.isSubmitting ? "Salvando..." : "Salvar alterações"}
				</CustomSubmitButton>
			</form>
		</Form>
	);
}
