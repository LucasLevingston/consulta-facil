import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { EducationList } from "./EducationList";

vi.mock("./use-delete-education", () => ({
	useDeleteEducation: () => ({ mutate: vi.fn(), isPending: false }),
}));
vi.mock("./EducationDialog", () => ({
	EducationDialog: () => <div data-testid="education-dialog" />,
}));
vi.mock("./EducationListItem", () => ({
	EducationListItem: ({ edu }: any) => <li>{edu.institution}</li>,
}));

describe("EducationList", () => {
	it("renders Formação acadêmica heading", () => {
		render(<EducationList professional={{ education: [] } as any} />);
		expect(screen.getByText("Formação acadêmica")).toBeInTheDocument();
	});

	it("renders empty state when no education", () => {
		render(<EducationList professional={{ education: [] } as any} />);
		expect(
			screen.getByText("Nenhuma formação cadastrada."),
		).toBeInTheDocument();
	});

	it("renders education items", () => {
		render(
			<EducationList
				professional={
					{
						education: [
							{ id: "1", institution: "USP" },
							{ id: "2", institution: "UNICAMP" },
						],
					} as any
				}
			/>,
		);
		expect(screen.getByText("USP")).toBeInTheDocument();
		expect(screen.getByText("UNICAMP")).toBeInTheDocument();
	});

	it("opens dialog when Adicionar clicked", async () => {
		render(<EducationList professional={{ education: [] } as any} />);
		await userEvent.click(screen.getByRole("button", { name: /Adicionar/ }));
		expect(screen.getByTestId("education-dialog")).toBeInTheDocument();
	});
});
