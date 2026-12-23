import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { EducationListItem } from "./EducationListItem";

const edu = {
	id: "1",
	institution: "USP",
	degree: "Medicina",
	fieldOfStudy: "Cardiologia",
	graduationYear: 2010,
};

describe("EducationListItem", () => {
	it("renders institution name", () => {
		render(
			<EducationListItem
				edu={edu}
				onEdit={vi.fn()}
				onDelete={vi.fn()}
				deleting={false}
			/>,
		);
		expect(screen.getByText("USP")).toBeInTheDocument();
	});

	it("renders degree and field of study", () => {
		render(
			<EducationListItem
				edu={edu}
				onEdit={vi.fn()}
				onDelete={vi.fn()}
				deleting={false}
			/>,
		);
		expect(screen.getByText(/Medicina — Cardiologia/)).toBeInTheDocument();
	});

	it("renders graduation year", () => {
		render(
			<EducationListItem
				edu={edu}
				onEdit={vi.fn()}
				onDelete={vi.fn()}
				deleting={false}
			/>,
		);
		expect(screen.getByText(/2010/)).toBeInTheDocument();
	});

	it("calls onEdit when edit button clicked", async () => {
		const onEdit = vi.fn();
		render(
			<EducationListItem
				edu={edu}
				onEdit={onEdit}
				onDelete={vi.fn()}
				deleting={false}
			/>,
		);
		await userEvent.click(screen.getAllByRole("button")[0]);
		expect(onEdit).toHaveBeenCalledWith(edu);
	});

	it("disables delete button when deleting", () => {
		render(
			<EducationListItem
				edu={edu}
				onEdit={vi.fn()}
				onDelete={vi.fn()}
				deleting={true}
			/>,
		);
		expect(screen.getAllByRole("button")[1]).toBeDisabled();
	});
});
