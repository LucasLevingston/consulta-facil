import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ReceptionistList } from "./ReceptionistList";

const receptionists = [
	{ id: "1", name: "Ana Lima", email: "ana@clinic.com" },
	{ id: "2", name: "Carlos Souza", email: "carlos@clinic.com" },
];

describe("ReceptionistList", () => {
	it("renders each receptionist name", () => {
		render(
			<ReceptionistList receptionists={receptionists} onRemove={vi.fn()} />,
		);
		expect(screen.getByText("Ana Lima")).toBeInTheDocument();
		expect(screen.getByText("Carlos Souza")).toBeInTheDocument();
	});

	it("renders each receptionist email", () => {
		render(
			<ReceptionistList receptionists={receptionists} onRemove={vi.fn()} />,
		);
		expect(screen.getByText("ana@clinic.com")).toBeInTheDocument();
	});

	it("renders remove button for each receptionist", () => {
		render(
			<ReceptionistList receptionists={receptionists} onRemove={vi.fn()} />,
		);
		expect(screen.getAllByRole("button")).toHaveLength(2);
	});

	it("calls onRemove with correct id when remove button clicked", async () => {
		const onRemove = vi.fn();
		render(
			<ReceptionistList receptionists={receptionists} onRemove={onRemove} />,
		);
		await userEvent.click(screen.getAllByRole("button")[0]);
		expect(onRemove).toHaveBeenCalledWith("1");
	});

	it("renders nothing when list is empty", () => {
		const { container } = render(
			<ReceptionistList receptionists={[]} onRemove={vi.fn()} />,
		);
		expect(container.firstChild?.childNodes).toHaveLength(0);
	});
});
