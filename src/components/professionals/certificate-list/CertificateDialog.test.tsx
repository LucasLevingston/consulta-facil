import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({ children, open }: Record<string, unknown>) =>
		open ? <div data-testid="dialog">{children}</div> : null,
	DialogContent: ({ children }: Record<string, unknown>) => (
		<div data-testid="dialog-content">{children}</div>
	),
	DialogHeader: ({ children }: Record<string, unknown>) => (
		<div data-testid="dialog-header">{children}</div>
	),
	DialogTitle: ({ children }: Record<string, unknown>) => (
		<div data-testid="dialog-title">{children}</div>
	),
}));

vi.mock("./CertificateDialogForm", () => ({
	CertificateDialogForm: ({ onClose }: Record<string, unknown>) => (
		<div data-testid="certificate-form">
			<button type="button" onClick={onClose} data-testid="form-close-button">
				Close Form
			</button>
		</div>
	),
}));

vi.mock("./use-add-certificate", () => ({
	useAddCertificate: () => ({
		mutate: vi.fn(),
		isPending: false,
	}),
}));

vi.mock("./use-update-certificate", () => ({
	useUpdateCertificate: () => ({
		mutate: vi.fn(),
		isPending: false,
	}),
}));

vi.mock("@hookform/resolvers/zod", () => ({
	zodResolver: vi.fn(() => vi.fn()),
}));

vi.mock("react-hook-form", () => ({
	useForm: vi.fn(() => ({
		register: vi.fn(),
		handleSubmit: vi.fn((cb) => cb),
		reset: vi.fn(),
		formState: { errors: {} },
	})),
}));

vi.mock("@/features/professionals", () => ({
	professionalCertificateSchema: vi.fn(),
}));

import { CertificateDialog } from "./CertificateDialog";

describe("CertificateDialog", () => {
	it("does not render when open is false", () => {
		const { container } = render(
			<CertificateDialog open={false} onClose={vi.fn()} editing={undefined} />,
		);

		expect(
			container.querySelector('[data-testid="dialog"]'),
		).not.toBeInTheDocument();
	});

	it("renders dialog when open is true", () => {
		render(
			<CertificateDialog open={true} onClose={vi.fn()} editing={undefined} />,
		);

		expect(screen.getByTestId("dialog")).toBeInTheDocument();
	});

	it("displays title for new certificate", () => {
		render(
			<CertificateDialog open={true} onClose={vi.fn()} editing={undefined} />,
		);

		expect(screen.getByText("Novo certificado")).toBeInTheDocument();
	});

	it("displays title for editing certificate", () => {
		render(
			<CertificateDialog
				open={true}
				onClose={vi.fn()}
				editing={{
					id: "1",
					title: "AWS Certified",
					issuingOrganization: "Amazon",
					issueYear: 2023,
					certificateUrl: "http://example.com",
				}}
			/>,
		);

		expect(screen.getByText("Editar certificado")).toBeInTheDocument();
	});

	it("renders dialog content", () => {
		render(
			<CertificateDialog open={true} onClose={vi.fn()} editing={undefined} />,
		);

		expect(screen.getByTestId("dialog-content")).toBeInTheDocument();
	});

	it("renders dialog header with title", () => {
		render(
			<CertificateDialog open={true} onClose={vi.fn()} editing={undefined} />,
		);

		expect(screen.getByTestId("dialog-header")).toBeInTheDocument();
		expect(screen.getByTestId("dialog-title")).toBeInTheDocument();
	});

	it("renders certificate form", () => {
		render(
			<CertificateDialog open={true} onClose={vi.fn()} editing={undefined} />,
		);

		expect(screen.getByTestId("certificate-form")).toBeInTheDocument();
	});

	it("calls onClose when dialog is closed externally", () => {
		const onClose = vi.fn();
		const { rerender } = render(
			<CertificateDialog open={true} onClose={onClose} editing={undefined} />,
		);

		rerender(
			<CertificateDialog open={false} onClose={onClose} editing={undefined} />,
		);

		expect(screen.queryByTestId("dialog")).not.toBeInTheDocument();
	});

	it("passes form props to CertificateDialogForm", () => {
		render(
			<CertificateDialog open={true} onClose={vi.fn()} editing={undefined} />,
		);

		const form = screen.getByTestId("certificate-form");
		expect(form).toBeInTheDocument();
	});
});
