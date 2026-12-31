import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CertificateDialog } from "./CertificateDialog";
import type { CertificateItem } from "./CertificateDialog.types";

vi.mock("./use-add-certificate", () => ({
	useAddCertificate: () => ({ mutate: vi.fn(), isPending: false }),
}));
vi.mock("./use-update-certificate", () => ({
	useUpdateCertificate: () => ({ mutate: vi.fn(), isPending: false }),
}));

const acls = {
	id: "k1",
	title: "ACLS",
	issuingOrganization: "AHA",
	issueYear: 2020,
	certificateUrl: "",
} as CertificateItem;
const bls = {
	id: "k2",
	title: "BLS",
	issuingOrganization: "AHA",
	issueYear: 2022,
	certificateUrl: "",
} as CertificateItem;

describe("CertificateDialog reopened for another item", () => {
	it("fills the form with the item when opened for editing after mounting closed", () => {
		const { rerender } = render(
			<CertificateDialog open={false} onClose={vi.fn()} />,
		);
		rerender(<CertificateDialog open onClose={vi.fn()} editing={acls} />);
		expect(screen.getByLabelText("Título")).toHaveValue("ACLS");
	});

	it("shows the newly picked item instead of the previous one", () => {
		const { rerender } = render(
			<CertificateDialog open onClose={vi.fn()} editing={acls} />,
		);
		rerender(
			<CertificateDialog open={false} onClose={vi.fn()} editing={acls} />,
		);
		rerender(<CertificateDialog open onClose={vi.fn()} editing={bls} />);
		expect(screen.getByLabelText("Título")).toHaveValue("BLS");
	});
});
