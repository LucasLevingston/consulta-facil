import { zodResolver } from "@hookform/resolvers/zod";
import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import type { ProfessionalEducationInput } from "@/features/professionals";
import { EducationDialogForm } from "./EducationDialogForm";

const educationSchema = z.object({
	degree: z.string(),
	institution: z.string(),
	fieldOfStudy: z.string().optional(),
	graduationYear: z.number().optional(),
});

function FormWrapper({
	onSubmit = vi.fn(),
	isPending = false,
	onClose = vi.fn(),
}: {
	onSubmit?: (data: ProfessionalEducationInput) => void;
	isPending?: boolean;
	onClose?: () => void;
}) {
	const form = useForm<ProfessionalEducationInput>({
		resolver: zodResolver(educationSchema as never),
		defaultValues: {
			degree: "BACHELORS",
			institution: "",
			fieldOfStudy: "",
			graduationYear: undefined,
		},
	});

	return (
		<EducationDialogForm
			form={form}
			onSubmit={onSubmit}
			isPending={isPending}
			onClose={onClose}
		/>
	);
}

describe("EducationDialogForm", () => {
	it("renders the form with all fields", () => {
		render(<FormWrapper />);

		expect(screen.getByText("Instituição")).toBeInTheDocument();
		expect(screen.getByText("Área")).toBeInTheDocument();
		expect(screen.getByText("Ano de conclusão")).toBeInTheDocument();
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

	it("displays placeholders in input fields", () => {
		render(<FormWrapper />);

		const institutionInput = screen.getByPlaceholderText("USP, Unicamp...");
		const areaInput = screen.getByPlaceholderText("Medicina, Psicologia...");
		const yearInput = screen.getByPlaceholderText("2010");

		expect(institutionInput).toBeInTheDocument();
		expect(areaInput).toBeInTheDocument();
		expect(yearInput).toBeInTheDocument();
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
});
