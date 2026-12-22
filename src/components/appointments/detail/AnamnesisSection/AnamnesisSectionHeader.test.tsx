import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AnamnesisSectionHeader } from "./AnamnesisSectionHeader";

describe("AnamnesisSectionHeader", () => {
	it("renders the anamnesis title with icon", () => {
		render(
			<AnamnesisSectionHeader
				canEdit={false}
				editing={false}
				showAiHelper={false}
				hasAnamnesis={false}
				onStartEdit={vi.fn()}
				onOpenAi={vi.fn()}
			/>,
		);

		expect(screen.getByText("Anamnese")).toBeInTheDocument();
	});

	it("does not show buttons when canEdit is false", () => {
		render(
			<AnamnesisSectionHeader
				canEdit={false}
				editing={false}
				showAiHelper={false}
				hasAnamnesis={false}
				onStartEdit={vi.fn()}
				onOpenAi={vi.fn()}
			/>,
		);

		expect(screen.queryByRole("button")).not.toBeInTheDocument();
	});

	it("shows edit button when canEdit is true and editing is false", () => {
		render(
			<AnamnesisSectionHeader
				canEdit={true}
				editing={false}
				showAiHelper={false}
				hasAnamnesis={true}
				onStartEdit={vi.fn()}
				onOpenAi={vi.fn()}
			/>,
		);

		expect(screen.getByRole("button", { name: /Editar/ })).toBeInTheDocument();
	});

	it("shows fill button when canEdit is true and no anamnesis exists", () => {
		render(
			<AnamnesisSectionHeader
				canEdit={true}
				editing={false}
				showAiHelper={false}
				hasAnamnesis={false}
				onStartEdit={vi.fn()}
				onOpenAi={vi.fn()}
			/>,
		);

		expect(
			screen.getByRole("button", { name: /Preencher/ }),
		).toBeInTheDocument();
	});

	it("calls onStartEdit when edit button is clicked", async () => {
		const onStartEdit = vi.fn();
		render(
			<AnamnesisSectionHeader
				canEdit={true}
				editing={false}
				showAiHelper={false}
				hasAnamnesis={true}
				onStartEdit={onStartEdit}
				onOpenAi={vi.fn()}
			/>,
		);

		const editButton = screen.getByRole("button", { name: /Editar/ });
		await userEvent.click(editButton);

		expect(onStartEdit).toHaveBeenCalledOnce();
	});

	it("shows AI helper button when showAiHelper is true", () => {
		render(
			<AnamnesisSectionHeader
				canEdit={true}
				editing={false}
				showAiHelper={true}
				hasAnamnesis={false}
				onStartEdit={vi.fn()}
				onOpenAi={vi.fn()}
			/>,
		);

		expect(
			screen.getByRole("button", { name: /Preencher com IA/ }),
		).toBeInTheDocument();
	});

	it("calls onOpenAi when AI helper button is clicked", async () => {
		const onOpenAi = vi.fn();
		render(
			<AnamnesisSectionHeader
				canEdit={true}
				editing={false}
				showAiHelper={true}
				hasAnamnesis={false}
				onStartEdit={vi.fn()}
				onOpenAi={onOpenAi}
			/>,
		);

		const aiButton = screen.getByRole("button", { name: /Preencher com IA/ });
		await userEvent.click(aiButton);

		expect(onOpenAi).toHaveBeenCalledOnce();
	});

	it("hides buttons when editing is true", () => {
		render(
			<AnamnesisSectionHeader
				canEdit={true}
				editing={true}
				showAiHelper={true}
				hasAnamnesis={true}
				onStartEdit={vi.fn()}
				onOpenAi={vi.fn()}
			/>,
		);

		expect(screen.queryByRole("button")).not.toBeInTheDocument();
	});
});
