import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ExperienceDialog } from "./ExperienceDialog";
import type { ExperienceItem } from "./ExperienceDialog.types";

vi.mock("./use-add-experience", () => ({
	useAddExperience: () => ({ mutate: vi.fn(), isPending: false }),
}));
vi.mock("./use-update-experience", () => ({
	useUpdateExperience: () => ({ mutate: vi.fn(), isPending: false }),
}));

const clinica = {
	id: "e1",
	position: "Psicóloga",
	institution: "Clínica Norte",
	startYear: 2015,
	endYear: 2018,
	description: "",
} as ExperienceItem;
const hospital = {
	id: "e2",
	position: "Nutricionista",
	institution: "Hospital Sul",
	startYear: 2019,
	endYear: 2021,
	description: "",
} as ExperienceItem;

describe("ExperienceDialog reopened for another item", () => {
	it("fills the form with the item when opened for editing after mounting closed", () => {
		const { rerender } = render(
			<ExperienceDialog open={false} onClose={vi.fn()} />,
		);
		rerender(<ExperienceDialog open onClose={vi.fn()} editing={clinica} />);
		expect(screen.getByLabelText("Cargo")).toHaveValue("Psicóloga");
	});

	it("shows the newly picked item instead of the previous one", () => {
		const { rerender } = render(
			<ExperienceDialog open onClose={vi.fn()} editing={clinica} />,
		);
		rerender(
			<ExperienceDialog open={false} onClose={vi.fn()} editing={clinica} />,
		);
		rerender(<ExperienceDialog open onClose={vi.fn()} editing={hospital} />);
		expect(screen.getByLabelText("Cargo")).toHaveValue("Nutricionista");
	});
});
