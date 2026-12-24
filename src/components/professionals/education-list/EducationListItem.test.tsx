import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	GraduationCap: () => <div data-testid="graduation-icon" />,
	Pencil: () => <div data-testid="pencil-icon" />,
	Trash2: () => <div data-testid="trash-icon" />,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		onClick,
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		onClick?: () => void;
	}) => (
		<button type="button" disabled={disabled} onClick={onClick}>
			{children}
		</button>
	),
}));

import type { EducationItem } from "./EducationDialog.types";
import { EducationListItem } from "./EducationListItem";

describe("EducationListItem", () => {
	const baseEducation: EducationItem = {
		id: "edu-1",
		institution: "Universidade Federal",
		degree: "Bacharelado",
		fieldOfStudy: "Engenharia",
		graduationYear: "2020",
	} as EducationItem;

	it("renderiza o nome da instituição", () => {
		render(
			<ul>
				<EducationListItem
					edu={baseEducation}
					onEdit={vi.fn()}
					onDelete={vi.fn()}
					deleting={false}
				/>
			</ul>,
		);
		expect(screen.getByText("Universidade Federal")).toBeInTheDocument();
	});

	it("renderiza o grau de formação", () => {
		render(
			<ul>
				<EducationListItem
					edu={baseEducation}
					onEdit={vi.fn()}
					onDelete={vi.fn()}
					deleting={false}
				/>
			</ul>,
		);
		expect(screen.getByText(/Bacharelado/)).toBeInTheDocument();
	});

	it("renderiza fieldOfStudy quando presente, formatado com travessão", () => {
		render(
			<ul>
				<EducationListItem
					edu={baseEducation}
					onEdit={vi.fn()}
					onDelete={vi.fn()}
					deleting={false}
				/>
			</ul>,
		);
		expect(screen.getByText(/Bacharelado — Engenharia/)).toBeInTheDocument();
	});

	it("chama onEdit com a educação ao clicar no botão editar", async () => {
		const onEdit = vi.fn();
		render(
			<ul>
				<EducationListItem
					edu={baseEducation}
					onEdit={onEdit}
					onDelete={vi.fn()}
					deleting={false}
				/>
			</ul>,
		);
		const buttons = screen.getAllByRole("button");
		await userEvent.click(buttons[0]);
		expect(onEdit).toHaveBeenCalledWith(baseEducation);
	});

	it("chama onDelete com o id da educação ao clicar no botão deletar", async () => {
		const onDelete = vi.fn();
		render(
			<ul>
				<EducationListItem
					edu={baseEducation}
					onEdit={vi.fn()}
					onDelete={onDelete}
					deleting={false}
				/>
			</ul>,
		);
		const buttons = screen.getAllByRole("button");
		await userEvent.click(buttons[1]);
		expect(onDelete).toHaveBeenCalledWith("edu-1");
	});
});
