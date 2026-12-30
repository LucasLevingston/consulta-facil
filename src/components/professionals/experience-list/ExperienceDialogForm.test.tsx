import { zodResolver } from "@hookform/resolvers/zod";
import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import type { ProfessionalExperienceInput } from "@/features/professionals";
import { ExperienceDialogForm } from "./ExperienceDialogForm";

const experienceSchema = z.object({
	position: z.string(),
	institution: z.string(),
	startYear: z.number().optional(),
	endYear: z.number().optional(),
	description: z.string().optional(),
});

function FormWrapper({
	onSubmit = vi.fn(),
	isPending = false,
	onClose = vi.fn(),
}: {
	onSubmit?: (data: ProfessionalExperienceInput) => void;
	isPending?: boolean;
	onClose?: () => void;
}) {
	const form = useForm<ProfessionalExperienceInput>({
		resolver: zodResolver(experienceSchema as never),
		defaultValues: {
			position: "",
			institution: "",
			startYear: undefined,
			endYear: undefined,
			description: "",
		},
	});

	return (
		<ExperienceDialogForm
			form={form}
			onSubmit={onSubmit}
			isPending={isPending}
			onClose={onClose}
		/>
	);
}

describe("ExperienceDialogForm", () => {
	it("renders the form with all fields", () => {
		render(<FormWrapper />);

		expect(screen.getByText("Cargo")).toBeInTheDocument();
		expect(screen.getByText("Instituição")).toBeInTheDocument();
		expect(screen.getByText("Descrição (opcional)")).toBeInTheDocument();
	});

	it("renders cancel and save buttons", () => {
		render(<FormWrapper />);

		const cancelButton = screen.getByRole("button", { name: /cancelar/i });
		const saveButton = screen.getByRole("button", { name: /salvar/i });

		expect(cancelButton).toBeInTheDocument();
		expect(saveButton).toBeInTheDocument();
		expect(cancelButton).toHaveAttribute("type", "button");
		expect(saveButton).toHaveAttribute("type", "submit");
	});

	it("disables save button when pending", () => {
		render(<FormWrapper isPending={true} />);

		const saveButton = screen.getByRole("button", { name: /salvando/i });
		expect(saveButton).toBeDisabled();
	});

	it("shows save text when not pending", () => {
		render(<FormWrapper isPending={false} />);

		expect(screen.getByRole("button", { name: /salvar/i })).toBeInTheDocument();
		expect(
			screen.queryByRole("button", { name: /salvando/i }),
		).not.toBeInTheDocument();
	});

	it("calls onClose when cancel button is clicked", () => {
		const onClose = vi.fn();
		render(<FormWrapper onClose={onClose} />);

		const cancelButton = screen.getByRole("button", { name: /cancelar/i });
		cancelButton.click();

		expect(onClose).toHaveBeenCalled();
	});

	it("displays correct placeholders in input fields", () => {
		render(<FormWrapper />);

		const positionInput = screen.getByPlaceholderText(
			"Psicólogo Clínico, Nutricionista Esportivo...",
		);
		const institutionInput = screen.getByPlaceholderText(
			"Hospital das Clínicas...",
		);
		const descriptionTextarea = screen.getByPlaceholderText(
			"Descreva suas atividades...",
		);

		expect(positionInput).toBeInTheDocument();
		expect(institutionInput).toBeInTheDocument();
		expect(descriptionTextarea).toBeInTheDocument();
	});

	it("renders form with correct structure", () => {
		const { container } = render(<FormWrapper />);

		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
		expect(form).toHaveClass("space-y-4");
	});

	it("cancel button has outline variant", () => {
		render(<FormWrapper />);

		const cancelButton = screen.getByRole("button", { name: /cancelar/i });
		expect(cancelButton).toHaveAttribute("data-variant", "outline");
	});

	it("renders form with submit and button type attributes correctly", () => {
		render(<FormWrapper />);

		const buttons = screen.getAllByRole("button");
		expect(buttons).toHaveLength(2);
		expect(buttons[0]).toHaveAttribute("type", "button");
		expect(buttons[1]).toHaveAttribute("type", "submit");
	});
});
