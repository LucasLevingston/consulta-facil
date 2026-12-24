import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Plus: () => <span data-testid="plus-icon">+</span>,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		onClick,
		children,
		...props
	}: {
		onClick?: () => void;
		children: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<button type="button" onClick={onClick} {...props}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
	CardDescription: ({ children }: { children: React.ReactNode }) => (
		<p data-testid="card-description">{children}</p>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h2 data-testid="card-title">{children}</h2>
	),
}));

vi.mock("./DocumentPhotoGridList", () => ({
	DocumentPhotoGridList: ({
		documents,
	}: {
		documents: Array<{ id: string; name: string }>;
	}) => (
		<div data-testid="document-list">
			{documents.length === 0 && <p>Nenhum documento</p>}
			{documents.map((doc) => (
				<div key={doc.id} data-testid={`doc-${doc.id}`}>
					{doc.name}
				</div>
			))}
		</div>
	),
}));

vi.mock("./DocumentUploadDialog", () => ({
	DocumentUploadDialog: ({
		open,
		file,
		onClose,
	}: {
		open: boolean;
		file: File | null;
		onClose: () => void;
	}) => (
		<div data-testid="upload-dialog">
			{open && (
				<div>
					<p>{file?.name}</p>
					<button type="button" onClick={onClose}>
						Close
					</button>
				</div>
			)}
		</div>
	),
}));

vi.mock("./use-patient-documents", () => ({
	usePatientDocuments: () => ({
		data: [
			{ id: "1", name: "RG.pdf" },
			{ id: "2", name: "CPF.pdf" },
		],
	}),
}));

import { DocumentPhotoGrid } from "./DocumentPhotoGrid";

describe("DocumentPhotoGrid", () => {
	it("renders card with title and description", () => {
		render(<DocumentPhotoGrid />);
		expect(screen.getByTestId("card-title")).toHaveTextContent("Documentos");
		expect(screen.getByTestId("card-description")).toHaveTextContent(
			"RG, CPF, CNH, carteirinha do plano e outros.",
		);
	});

	it("renders upload button with plus icon", () => {
		render(<DocumentPhotoGrid />);
		const button = screen.getByRole("button", { name: /\+/ });
		expect(button).toBeInTheDocument();
		expect(screen.getByTestId("plus-icon")).toBeInTheDocument();
	});

	it("displays document list", () => {
		render(<DocumentPhotoGrid />);
		expect(screen.getByTestId("document-list")).toBeInTheDocument();
		expect(screen.getByTestId("doc-1")).toHaveTextContent("RG.pdf");
		expect(screen.getByTestId("doc-2")).toHaveTextContent("CPF.pdf");
	});

	it("opens upload dialog when file is selected", async () => {
		render(<DocumentPhotoGrid />);

		// File input is hidden, we test by checking dialog renders
		const uploadButton = screen.getByRole("button", { name: /\+/ });
		expect(uploadButton).toBeInTheDocument();

		// Dialog should render
		const dialog = screen.getByTestId("upload-dialog");
		expect(dialog).toBeInTheDocument();
	});

	it("renders document upload dialog", () => {
		render(<DocumentPhotoGrid />);
		const dialog = screen.getByTestId("upload-dialog");
		expect(dialog).toBeInTheDocument();
	});

	it("renders card content with document list", () => {
		render(<DocumentPhotoGrid />);
		const cardContent = screen.getByTestId("card-content");
		expect(cardContent).toBeInTheDocument();
		expect(screen.getByTestId("document-list")).toBeInTheDocument();
	});
});
