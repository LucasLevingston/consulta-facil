import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ExperienceListItem } from "./ExperienceListItem";

const exp = {
	id: "1",
	position: "Cardiologista",
	institution: "Hospital ABC",
	startYear: 2015,
	endYear: 2020,
	description: null,
};

describe("ExperienceListItem", () => {
	it("renders position", () => {
		render(
			<ExperienceListItem
				exp={exp}
				onEdit={vi.fn()}
				onDelete={vi.fn()}
				deleting={false}
			/>,
		);
		expect(screen.getByText("Cardiologista")).toBeInTheDocument();
	});

	it("renders institution and years", () => {
		render(
			<ExperienceListItem
				exp={exp}
				onEdit={vi.fn()}
				onDelete={vi.fn()}
				deleting={false}
			/>,
		);
		expect(screen.getByText(/Hospital ABC/)).toBeInTheDocument();
		expect(screen.getByText(/2015/)).toBeInTheDocument();
	});

	it("renders atual when no endYear", () => {
		render(
			<ExperienceListItem
				exp={{ ...exp, endYear: null }}
				onEdit={vi.fn()}
				onDelete={vi.fn()}
				deleting={false}
			/>,
		);
		expect(screen.getByText(/atual/)).toBeInTheDocument();
	});

	it("calls onEdit when edit button clicked", async () => {
		const onEdit = vi.fn();
		render(
			<ExperienceListItem
				exp={exp}
				onEdit={onEdit}
				onDelete={vi.fn()}
				deleting={false}
			/>,
		);
		await userEvent.click(screen.getAllByRole("button")[0]);
		expect(onEdit).toHaveBeenCalledWith(exp);
	});

	it("disables delete when deleting", () => {
		render(
			<ExperienceListItem
				exp={exp}
				onEdit={vi.fn()}
				onDelete={vi.fn()}
				deleting={true}
			/>,
		);
		expect(screen.getAllByRole("button")[1]).toBeDisabled();
	});
});
