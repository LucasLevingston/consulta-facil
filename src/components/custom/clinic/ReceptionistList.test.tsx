import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ReceptionistList } from "./ReceptionistList";

vi.mock("lucide-react", () => ({
	Trash2: () => null,
}));

describe("ReceptionistList", () => {
	it("renders receptionist name", () => {
		const mockOnRemove = vi.fn();
		const receptionists = [
			{ id: "r-1", name: "Ana Silva", email: "ana@clinic.com" },
		];
		render(
			<ReceptionistList
				receptionists={receptionists}
				onRemove={mockOnRemove}
			/>,
		);
		expect(screen.getByText("Ana Silva")).toBeInTheDocument();
	});

	it("renders receptionist email", () => {
		const mockOnRemove = vi.fn();
		const receptionists = [
			{ id: "r-1", name: "Ana Silva", email: "ana@clinic.com" },
		];
		render(
			<ReceptionistList
				receptionists={receptionists}
				onRemove={mockOnRemove}
			/>,
		);
		expect(screen.getByText("ana@clinic.com")).toBeInTheDocument();
	});

	it("renders a card for each receptionist with 2 receptionists showing 2 names visible", () => {
		const mockOnRemove = vi.fn();
		const receptionists = [
			{ id: "r-1", name: "Ana Silva", email: "ana@clinic.com" },
			{ id: "r-2", name: "Carlos Santos", email: "carlos@clinic.com" },
		];
		render(
			<ReceptionistList
				receptionists={receptionists}
				onRemove={mockOnRemove}
			/>,
		);
		expect(screen.getByText("Ana Silva")).toBeInTheDocument();
		expect(screen.getByText("Carlos Santos")).toBeInTheDocument();
	});

	it("calls onRemove with correct id when delete button clicked", async () => {
		const mockOnRemove = vi.fn();
		const receptionists = [
			{ id: "r-1", name: "Ana Silva", email: "ana@clinic.com" },
		];
		render(
			<ReceptionistList
				receptionists={receptionists}
				onRemove={mockOnRemove}
			/>,
		);
		const deleteButton = screen.getByRole("button");
		await userEvent.click(deleteButton);
		expect(mockOnRemove).toHaveBeenCalledWith("r-1");
	});
});
