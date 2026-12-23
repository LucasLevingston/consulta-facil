import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { EmergencyContactItem } from "./EmergencyContactItem";

function makeContact(overrides = {}) {
	return {
		id: "c1",
		name: "Maria Silva",
		phone: "(11) 99999-0000",
		relationship: "SPOUSE" as const,
		email: null,
		...overrides,
	};
}

describe("EmergencyContactItem", () => {
	it("renders contact name", () => {
		render(
			<EmergencyContactItem
				contact={makeContact()}
				onEdit={vi.fn()}
				onDelete={vi.fn()}
				isDeleting={false}
			/>,
		);
		expect(screen.getByText("Maria Silva")).toBeInTheDocument();
	});

	it("renders phone", () => {
		render(
			<EmergencyContactItem
				contact={makeContact()}
				onEdit={vi.fn()}
				onDelete={vi.fn()}
				isDeleting={false}
			/>,
		);
		expect(screen.getByText(/\(11\) 99999-0000/)).toBeInTheDocument();
	});

	it("renders email when present", () => {
		render(
			<EmergencyContactItem
				contact={makeContact({ email: "maria@email.com" })}
				onEdit={vi.fn()}
				onDelete={vi.fn()}
				isDeleting={false}
			/>,
		);
		expect(screen.getByText(/maria@email.com/)).toBeInTheDocument();
	});

	it("calls onEdit when edit button clicked", async () => {
		const onEdit = vi.fn();
		const contact = makeContact();
		render(
			<EmergencyContactItem
				contact={contact}
				onEdit={onEdit}
				onDelete={vi.fn()}
				isDeleting={false}
			/>,
		);
		const buttons = screen.getAllByRole("button");
		await userEvent.click(buttons[0]);
		expect(onEdit).toHaveBeenCalledWith(contact);
	});

	it("disables delete button when isDeleting", () => {
		render(
			<EmergencyContactItem
				contact={makeContact()}
				onEdit={vi.fn()}
				onDelete={vi.fn()}
				isDeleting={true}
			/>,
		);
		const buttons = screen.getAllByRole("button");
		expect(buttons[1]).toBeDisabled();
	});
});
