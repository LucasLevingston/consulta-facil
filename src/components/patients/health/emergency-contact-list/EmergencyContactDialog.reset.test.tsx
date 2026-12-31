import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EmergencyContactDialog } from "./EmergencyContactDialog";

vi.mock("./use-add-emergency-contact", () => ({
	useAddEmergencyContact: () => ({ mutate: vi.fn(), isPending: false }),
}));
vi.mock("./use-update-emergency-contact", () => ({
	useUpdateEmergencyContact: () => ({ mutate: vi.fn(), isPending: false }),
}));

const ana = {
	id: "c1",
	name: "Ana Souza",
	phone: "11987654321",
	email: "ana@example.com",
};
const bruno = { id: "c2", name: "Bruno Lima", phone: "21912345678", email: "" };

describe("EmergencyContactDialog reopened for another contact", () => {
	it("fills the form with the contact when opened for editing after mounting closed", () => {
		const { rerender } = render(
			<EmergencyContactDialog open={false} onClose={vi.fn()} />,
		);
		rerender(<EmergencyContactDialog open onClose={vi.fn()} editing={ana} />);
		expect(screen.getByPlaceholderText("Maria Silva")).toHaveValue("Ana Souza");
	});

	it("shows the newly picked contact instead of the previous one", () => {
		const { rerender } = render(
			<EmergencyContactDialog open onClose={vi.fn()} editing={ana} />,
		);
		rerender(
			<EmergencyContactDialog open={false} onClose={vi.fn()} editing={ana} />,
		);
		rerender(<EmergencyContactDialog open onClose={vi.fn()} editing={bruno} />);
		expect(screen.getByPlaceholderText("Maria Silva")).toHaveValue(
			"Bruno Lima",
		);
	});
});
