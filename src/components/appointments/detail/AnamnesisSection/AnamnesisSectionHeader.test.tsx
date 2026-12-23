import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AnamnesisSectionHeader } from "./AnamnesisSectionHeader";

describe("AnamnesisSectionHeader", () => {
	const defaults = {
		canEdit: false,
		editing: false,
		showAiHelper: false,
		hasAnamnesis: false,
		onStartEdit: vi.fn(),
		onOpenAi: vi.fn(),
	};

	it("renders Anamnese title", () => {
		render(<AnamnesisSectionHeader {...defaults} />);
		expect(screen.getByText("Anamnese")).toBeInTheDocument();
	});

	it("hides edit buttons when canEdit is false", () => {
		render(<AnamnesisSectionHeader {...defaults} canEdit={false} />);
		expect(screen.queryByRole("button")).not.toBeInTheDocument();
	});

	it("shows Preencher button when canEdit and not editing", () => {
		render(
			<AnamnesisSectionHeader
				{...defaults}
				canEdit={true}
				hasAnamnesis={false}
			/>,
		);
		expect(
			screen.getByRole("button", { name: "Preencher" }),
		).toBeInTheDocument();
	});

	it("shows Editar button when canEdit and hasAnamnesis", () => {
		render(
			<AnamnesisSectionHeader
				{...defaults}
				canEdit={true}
				hasAnamnesis={true}
			/>,
		);
		expect(
			screen.getByRole("button", { name: "Editar" }),
		).toBeInTheDocument();
	});

	it("hides edit buttons when editing is true", () => {
		render(
			<AnamnesisSectionHeader {...defaults} canEdit={true} editing={true} />,
		);
		expect(screen.queryByRole("button")).not.toBeInTheDocument();
	});

	it("shows AI button when showAiHelper is true", () => {
		render(
			<AnamnesisSectionHeader
				{...defaults}
				canEdit={true}
				showAiHelper={true}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Preencher com IA/i }),
		).toBeInTheDocument();
	});

	it("calls onStartEdit when edit button is clicked", async () => {
		const onStartEdit = vi.fn();
		render(
			<AnamnesisSectionHeader
				{...defaults}
				canEdit={true}
				onStartEdit={onStartEdit}
			/>,
		);
		await userEvent.click(screen.getByRole("button", { name: "Preencher" }));
		expect(onStartEdit).toHaveBeenCalledOnce();
	});

	it("calls onOpenAi when AI button is clicked", async () => {
		const onOpenAi = vi.fn();
		render(
			<AnamnesisSectionHeader
				{...defaults}
				canEdit={true}
				showAiHelper={true}
				onOpenAi={onOpenAi}
			/>,
		);
		await userEvent.click(
			screen.getByRole("button", { name: /Preencher com IA/i }),
		);
		expect(onOpenAi).toHaveBeenCalledOnce();
	});
});
