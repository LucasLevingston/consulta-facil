import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormField: ({
		render,
	}: {
		render: (arg: {
			field: { value: string | number | null; onChange: (v: unknown) => void };
		}) => React.ReactNode;
	}) =>
		render({
			field: {
				value: "",
				onChange: vi.fn(),
			},
		}),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => null,
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({
		placeholder,
		type,
		...props
	}: {
		placeholder?: string;
		type?: string;
		[key: string]: unknown;
	}) => (
		<input
			data-testid={`input-${type || "text"}`}
			placeholder={placeholder}
			type={type}
			{...props}
		/>
	),
}));

import { vi } from "vitest";
import type { ProfessionalCertificateInput } from "@/features/professionals";
import { CertificateOptionalFields } from "./CertificateOptionalFields";

function FormWrapper() {
	const form = useForm<ProfessionalCertificateInput>({
		defaultValues: {
			title: "",
			issuingOrganization: null,
			issueYear: null,
			certificateUrl: null,
		},
	});

	return <CertificateOptionalFields form={form} />;
}

describe("CertificateOptionalFields", () => {
	it("renders Instituição emissora label", () => {
		render(<FormWrapper />);
		expect(screen.getByText("Instituição emissora")).toBeInTheDocument();
	});

	it("renders Instituição emissora input with placeholder", () => {
		render(<FormWrapper />);
		const inputs = screen.getAllByTestId("input-text");
		const orgInput = inputs.find(
			(el) => el.getAttribute("placeholder") === "AHA, CFM...",
		);
		expect(orgInput).toBeInTheDocument();
	});

	it("renders Ano de emissão label", () => {
		render(<FormWrapper />);
		expect(screen.getByText("Ano de emissão")).toBeInTheDocument();
	});

	it("renders Ano de emissão input with type='number'", () => {
		render(<FormWrapper />);
		expect(screen.getByTestId("input-number")).toHaveAttribute(
			"type",
			"number",
		);
		expect(screen.getByTestId("input-number")).toHaveAttribute(
			"placeholder",
			"2021",
		);
	});

	it("renders Link do certificado (opcional) label and input", () => {
		render(<FormWrapper />);
		expect(
			screen.getByText("Link do certificado (opcional)"),
		).toBeInTheDocument();
		const inputs = screen.getAllByTestId("input-text");
		const urlInput = inputs.find(
			(el) => el.getAttribute("placeholder") === "https://...",
		);
		expect(urlInput).toBeInTheDocument();
	});
});
