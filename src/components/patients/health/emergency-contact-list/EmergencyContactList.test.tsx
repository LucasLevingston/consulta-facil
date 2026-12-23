import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { EmergencyContactList } from "./EmergencyContactList";

vi.mock("./use-emergency-contacts", () => ({
	useEmergencyContacts: () => ({ data: [] }),
}));
vi.mock("./use-delete-emergency-contact", () => ({
	useDeleteEmergencyContact: () => ({ mutate: vi.fn(), isPending: false }),
}));
vi.mock("./EmergencyContactDialog", () => ({
	EmergencyContactDialog: () => <div data-testid="contact-dialog" />,
}));
vi.mock("./EmergencyContactItem", () => ({
	EmergencyContactItem: ({ contact }: any) => <li>{contact.name}</li>,
}));

describe("EmergencyContactList", () => {
	it("renders Contatos de emergência heading", () => {
		render(<EmergencyContactList />);
		expect(screen.getByText("Contatos de emergência")).toBeInTheDocument();
	});

	it("renders empty state when no contacts", () => {
		render(<EmergencyContactList />);
		expect(screen.getByText("Nenhum contato cadastrado.")).toBeInTheDocument();
	});

	it("opens dialog when Adicionar clicked", async () => {
		render(<EmergencyContactList />);
		await userEvent.click(screen.getByRole("button", { name: /Adicionar/ }));
		expect(screen.getByTestId("contact-dialog")).toBeInTheDocument();
	});
});
