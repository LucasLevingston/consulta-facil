import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	ExternalLink: () => null,
	FileText: () => null,
	Trash2: () => null,
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		...props
	}: {
		children: React.ReactNode;
		onClick?: () => void;
	} & Record<string, unknown>) => (
		<button {...props} onClick={onClick} type="button">
			{children}
		</button>
	),
}));

vi.mock("@/features/patients", () => ({
	DOCUMENT_TYPE_LABELS: {
		CPF: "CPF",
		RG: "RG",
		CNH: "CNH",
		PASSPORT: "Passaporte",
	},
}));

vi.mock("./use-delete-document", () => ({
	useDeleteDocument: () => ({
		mutate: vi.fn(),
		isPending: false,
	}),
}));

import type { PatientDocumentResponse } from "@/features/patients";
import { DocumentPhotoGridList } from "./DocumentPhotoGridList";

describe("DocumentPhotoGridList", () => {
	const baseDocument: PatientDocumentResponse = {
		id: "doc-1",
		patientId: "patient-1",
		documentType: "CPF",
		documentLabel: undefined,
		fileUrl: "https://example.com/doc.pdf",
		createdAt: "2026-12-01T10:00:00Z",
		updatedAt: "2026-12-01T10:00:00Z",
	};

	it("renders empty state when no documents", () => {
		render(<DocumentPhotoGridList documents={[]} />);
		expect(screen.getByText("Nenhum documento enviado.")).toBeInTheDocument();
	});

	it("renders document type label for each document", () => {
		const documents: PatientDocumentResponse[] = [
			baseDocument,
			{ ...baseDocument, id: "doc-2", documentType: "RG" },
		];
		render(<DocumentPhotoGridList documents={documents} />);
		expect(screen.getByText("CPF")).toBeInTheDocument();
		expect(screen.getByText("RG")).toBeInTheDocument();
	});

	it("renders document label when present", () => {
		const documents: PatientDocumentResponse[] = [
			{ ...baseDocument, documentLabel: "CPF Principal" },
		];
		render(<DocumentPhotoGridList documents={documents} />);
		expect(screen.getByText("CPF Principal")).toBeInTheDocument();
	});

	it("renders Ver button with link to file", () => {
		const documents: PatientDocumentResponse[] = [baseDocument];
		render(<DocumentPhotoGridList documents={documents} />);
		const links = screen.getAllByRole("link");
		expect(links[0]).toHaveAttribute("href", "https://example.com/doc.pdf");
		expect(screen.getByText("Ver")).toBeInTheDocument();
	});

	it("renders delete button for each document", async () => {
		const documents: PatientDocumentResponse[] = [
			baseDocument,
			{ ...baseDocument, id: "doc-2" },
		];
		render(<DocumentPhotoGridList documents={documents} />);
		const deleteButtons = screen.getAllByRole("button", {
			name: "",
		} as unknown as { name: string });
		expect(deleteButtons.length).toBeGreaterThanOrEqual(2);
	});
});
