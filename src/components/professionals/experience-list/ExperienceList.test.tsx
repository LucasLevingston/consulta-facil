import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ExperienceList } from "./ExperienceList";

vi.mock("./use-delete-experience", () => ({
	useDeleteExperience: () => ({ mutate: vi.fn(), isPending: false }),
}));
vi.mock("./ExperienceDialog", () => ({
	ExperienceDialog: () => <div data-testid="experience-dialog" />,
}));
vi.mock("./ExperienceListItem", () => ({
	ExperienceListItem: ({ exp }: any) => <li>{exp.position}</li>,
}));

describe("ExperienceList", () => {
	it("renders Experiência profissional heading", () => {
		render(<ExperienceList professional={{ experience: [] } as any} />);
		expect(screen.getByText("Experiência profissional")).toBeInTheDocument();
	});

	it("renders empty state when no experience", () => {
		render(<ExperienceList professional={{ experience: [] } as any} />);
		expect(
			screen.getByText("Nenhuma experiência cadastrada."),
		).toBeInTheDocument();
	});

	it("renders experience items", () => {
		render(
			<ExperienceList
				professional={
					{
						experience: [
							{ id: "1", position: "Médico Residente" },
							{ id: "2", position: "Cardiologista" },
						],
					} as any
				}
			/>,
		);
		expect(screen.getByText("Médico Residente")).toBeInTheDocument();
		expect(screen.getByText("Cardiologista")).toBeInTheDocument();
	});

	it("opens dialog when Adicionar clicked", async () => {
		render(<ExperienceList professional={{ experience: [] } as any} />);
		await userEvent.click(screen.getByRole("button", { name: /Adicionar/ }));
		expect(screen.getByTestId("experience-dialog")).toBeInTheDocument();
	});
});
