import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import NotFound from "@/app/not-found";
import { AvatarUpload } from "@/components/custom/avatar-upload/avatar-upload";
import { CustomButton } from "@/components/custom/custom-button";
import { FormFieldPassword } from "@/components/custom/forms-components/FormFieldPassword/FormFieldPassword";
import { FileUploader } from "@/components/FileUploader";
import { ProfessionalComboboxTrigger } from "@/components/forms/Appointments/steps/ProfessionalComboboxTrigger";
import { Form, FormField, FormItem } from "@/components/ui/form";

vi.mock("@/features/auth", () => ({ useUserStore: () => ({ user: null }) }));
vi.mock("@/components/custom/avatar-upload/use-avatar-upload", () => ({
	useAvatarUpload: () => ({ uploading: false, uploadAvatar: vi.fn() }),
}));

function PasswordHarness() {
	const form = useForm({ defaultValues: { password: "" } });
	return (
		<Form {...form}>
			<FormField
				control={form.control}
				name="password"
				render={({ field }) => (
					<FormItem>
						<FormFieldPassword field={field} placeholder="" />
					</FormItem>
				)}
			/>
		</Form>
	);
}

describe("nomes acessíveis", () => {
	it("o botão de mostrar a senha diz o que faz", async () => {
		render(<PasswordHarness />);
		await userEvent.click(
			screen.getByRole("button", { name: "Mostrar senha" }),
		);
		expect(
			screen.getByRole("button", { name: "Ocultar senha" }),
		).toBeInTheDocument();
	});

	it("o botão da foto de perfil tem nome", () => {
		render(<AvatarUpload />);
		expect(
			screen.getByRole("button", { name: "Alterar foto" }),
		).toBeInTheDocument();
	});

	it("a busca de profissional tem nome", () => {
		render(<ProfessionalComboboxTrigger open={false} hasValue={false} />);
		expect(
			screen.getByRole("combobox", { name: "Buscar profissional" }),
		).toBeInTheDocument();
	});

	it("o campo de arquivo tem nome", () => {
		render(<FileUploader files={[]} onChange={vi.fn()} imageProfile={false} />);
		expect(screen.getByLabelText("Enviar arquivo")).toBeInTheDocument();
	});

	it("a página 404 anuncia um único título", () => {
		render(<NotFound />);
		expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
	});
});

describe("contraste", () => {
	it("o botão ghost não herda o fundo azul do botão padrão", () => {
		render(<CustomButton variant="ghost">Ver todas</CustomButton>);
		expect(screen.getByRole("button")).not.toHaveClass("bg-primary");
	});

	it("o texto primário no tema escuro usa o azul claro da marca", () => {
		const css = readFileSync("src/app/globals.css", "utf8");
		expect(css).toMatch(
			/\.dark \.text-primary\s*\{\s*color: var\(--brand-blue\);/,
		);
	});
});

describe("alternância entre lista e mapa", () => {
	it.each([
		"src/components/custom/professionals-content/ProfessionalsToolbar.tsx",
		"src/components/clinics/ClinicsFilters/ClinicsLocationViewControls.tsx",
	])("%s nomeia os dois botões", (path) => {
		const source = readFileSync(path, "utf8");
		expect(source).toContain('aria-label="Ver em lista"');
		expect(source).toContain('aria-label="Ver no mapa"');
	});
});
