import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EducationDialog } from "./EducationDialog";
import type { EducationItem } from "./EducationDialog.types";

vi.mock("./use-add-education", () => ({
	useAddEducation: () => ({ mutate: vi.fn(), isPending: false }),
}));
vi.mock("./use-update-education", () => ({
	useUpdateEducation: () => ({ mutate: vi.fn(), isPending: false }),
}));

const usp = {
	id: "f1",
	degree: "Graduação",
	institution: "USP",
	fieldOfStudy: "Medicina",
	graduationYear: 2010,
} as EducationItem;
const unicamp = {
	id: "f2",
	degree: "Mestrado",
	institution: "Unicamp",
	fieldOfStudy: "Psicologia",
	graduationYear: 2014,
} as EducationItem;

describe("EducationDialog reopened for another item", () => {
	it("fills the form with the item when opened for editing after mounting closed", () => {
		const { rerender } = render(
			<EducationDialog open={false} onClose={vi.fn()} />,
		);
		rerender(<EducationDialog open onClose={vi.fn()} editing={usp} />);
		expect(screen.getByLabelText("Instituição")).toHaveValue("USP");
	});

	it("shows the newly picked item instead of the previous one", () => {
		const { rerender } = render(
			<EducationDialog open onClose={vi.fn()} editing={usp} />,
		);
		rerender(<EducationDialog open={false} onClose={vi.fn()} editing={usp} />);
		rerender(<EducationDialog open onClose={vi.fn()} editing={unicamp} />);
		expect(screen.getByLabelText("Instituição")).toHaveValue("Unicamp");
	});
});
