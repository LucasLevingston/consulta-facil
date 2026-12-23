import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CertificateList } from "./CertificateList";

vi.mock("./use-delete-certificate", () => ({
	useDeleteCertificate: () => ({ mutate: vi.fn(), isPending: false }),
}));
vi.mock("./CertificateDialog", () => ({
	CertificateDialog: () => <div data-testid="certificate-dialog" />,
}));
vi.mock("./CertificateListItem", () => ({
	CertificateListItem: ({ cert }: any) => <li>{cert.title}</li>,
}));

describe("CertificateList", () => {
	it("renders Certificados heading", () => {
		render(<CertificateList professional={{ certificates: [] } as any} />);
		expect(screen.getByText("Certificados")).toBeInTheDocument();
	});

	it("renders empty state when no certificates", () => {
		render(<CertificateList professional={{ certificates: [] } as any} />);
		expect(
			screen.getByText("Nenhum certificado cadastrado."),
		).toBeInTheDocument();
	});

	it("renders certificate titles", () => {
		render(
			<CertificateList
				professional={
					{
						certificates: [
							{ id: "1", title: "AWS Certified" },
							{ id: "2", title: "React Expert" },
						],
					} as any
				}
			/>,
		);
		expect(screen.getByText("AWS Certified")).toBeInTheDocument();
		expect(screen.getByText("React Expert")).toBeInTheDocument();
	});

	it("opens dialog when Adicionar clicked", async () => {
		render(<CertificateList professional={{ certificates: [] } as any} />);
		await userEvent.click(screen.getByRole("button", { name: /Adicionar/ }));
		expect(screen.getByTestId("certificate-dialog")).toBeInTheDocument();
	});
});
