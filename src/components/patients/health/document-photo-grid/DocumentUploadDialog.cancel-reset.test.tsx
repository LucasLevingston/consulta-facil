import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const upload = vi.hoisted(() => ({ mutate: vi.fn(), isPending: false }));

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({ children, open }: { children: ReactNode; open: boolean }) =>
		open ? <div>{children}</div> : null,
	DialogContent: ({ children }: { children: ReactNode }) => (
		<div>{children}</div>
	),
	DialogHeader: ({ children }: { children: ReactNode }) => (
		<div>{children}</div>
	),
	DialogTitle: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));

vi.mock("./DocumentTypeSelect", () => ({
	DocumentTypeSelect: ({
		value,
		onChange,
	}: {
		value: string;
		onChange: (v: string) => void;
	}) => (
		<select
			aria-label="Tipo de documento"
			value={value}
			onChange={(e) => onChange(e.target.value)}
		>
			<option value="OTHER">Outro</option>
			<option value="ID">Documento de Identidade</option>
		</select>
	),
}));

vi.mock("./use-upload-document", () => ({ useUploadDocument: () => upload }));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

import { DocumentUploadDialog } from "./DocumentUploadDialog";

const file = new File(["x"], "doc.pdf", { type: "application/pdf" });

describe("DocumentUploadDialog reset on close", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		upload.isPending = false;
	});

	it("clears type and label when cancelled", async () => {
		const onClose = vi.fn();
		const { rerender } = render(
			<DocumentUploadDialog open file={file} onClose={onClose} />,
		);
		await userEvent.type(
			screen.getByPlaceholderText("Ex: Carteirinha Unimed"),
			"Carteirinha",
		);
		fireEvent.change(
			screen.getByRole("combobox", { name: "Tipo de documento" }),
			{
				target: { value: "ID" },
			},
		);

		await userEvent.click(screen.getByRole("button", { name: "Cancelar" }));
		expect(onClose).toHaveBeenCalledTimes(1);

		rerender(
			<DocumentUploadDialog open={false} file={file} onClose={onClose} />,
		);
		rerender(<DocumentUploadDialog open file={file} onClose={onClose} />);
		expect(
			screen.getByPlaceholderText<HTMLInputElement>("Ex: Carteirinha Unimed")
				.value,
		).toBe("");
		expect(
			screen.getByRole<HTMLSelectElement>("combobox", {
				name: "Tipo de documento",
			}).value,
		).toBe("OTHER");
	});
});
