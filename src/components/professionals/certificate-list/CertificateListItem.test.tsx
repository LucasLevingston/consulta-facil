import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Award: () => null,
	ExternalLink: () => null,
	Pencil: () => null,
	Trash2: () => null,
}));

import type { CertificateItem } from "./CertificateDialog.types";
import { CertificateListItem } from "./CertificateListItem";

describe("CertificateListItem", () => {
	const baseCert: CertificateItem = {
		id: "cert-1",
		title: "Certificação em Cardiologia",
		issuingOrganization: "Sociedade Brasileira de Cardiologia",
		issueYear: "2023",
		certificateUrl: undefined,
	};

	it("renders cert title", () => {
		const mockOnEdit = vi.fn();
		const mockOnDelete = vi.fn();
		render(
			<CertificateListItem
				cert={baseCert}
				onEdit={mockOnEdit}
				onDelete={mockOnDelete}
				deleting={false}
			/>,
		);
		expect(screen.getByText("Certificação em Cardiologia")).toBeInTheDocument();
	});

	it("renders issuingOrganization", () => {
		const mockOnEdit = vi.fn();
		const mockOnDelete = vi.fn();
		render(
			<CertificateListItem
				cert={baseCert}
				onEdit={mockOnEdit}
				onDelete={mockOnDelete}
				deleting={false}
			/>,
		);
		expect(
			screen.getByText(/Sociedade Brasileira de Cardiologia/),
		).toBeInTheDocument();
	});

	it("renders issueYear when present (e.g. ' · 2023')", () => {
		const mockOnEdit = vi.fn();
		const mockOnDelete = vi.fn();
		render(
			<CertificateListItem
				cert={baseCert}
				onEdit={mockOnEdit}
				onDelete={mockOnDelete}
				deleting={false}
			/>,
		);
		expect(screen.getByText(/· 2023/)).toBeInTheDocument();
	});

	it("calls onEdit with cert when edit button clicked", async () => {
		const mockOnEdit = vi.fn();
		const mockOnDelete = vi.fn();
		render(
			<CertificateListItem
				cert={baseCert}
				onEdit={mockOnEdit}
				onDelete={mockOnDelete}
				deleting={false}
			/>,
		);
		const buttons = screen.getAllByRole("button");
		const editButton = buttons[0];
		await userEvent.click(editButton);
		expect(mockOnEdit).toHaveBeenCalledWith(baseCert);
	});

	it("calls onDelete with cert.id when delete button clicked", async () => {
		const mockOnEdit = vi.fn();
		const mockOnDelete = vi.fn();
		render(
			<CertificateListItem
				cert={baseCert}
				onEdit={mockOnEdit}
				onDelete={mockOnDelete}
				deleting={false}
			/>,
		);
		const buttons = screen.getAllByRole("button");
		const deleteButton = buttons[1];
		await userEvent.click(deleteButton);
		expect(mockOnDelete).toHaveBeenCalledWith("cert-1");
	});
});
