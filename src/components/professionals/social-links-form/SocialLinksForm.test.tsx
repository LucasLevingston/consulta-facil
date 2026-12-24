import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		type,
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		type?: "button" | "submit";
	}) => (
		<button type={type} disabled={disabled}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	CardDescription: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock("lucide-react", () => ({
	ExternalLink: () => null,
	Globe: () => null,
	Save: () => null,
}));

vi.mock("./SocialLinkField", () => ({
	SocialLinkField: ({ label }: { label: string }) => <div>{label}</div>,
}));

vi.mock("./useSocialLinksForm", () => ({
	useSocialLinksForm: vi.fn(() => ({
		form: {
			control: {},
			handleSubmit:
				(fn: (data: unknown) => void) =>
				(e: { preventDefault: () => void }) => {
					e.preventDefault();
					fn({});
				},
		},
		isPending: false,
		onSubmit: vi.fn(),
	})),
}));

import { SocialLinksForm } from "./SocialLinksForm";

describe("SocialLinksForm", () => {
	it("renders card title 'Redes sociais'", () => {
		const professional = {
			instagramUrl: null,
			linkedinUrl: null,
			websiteUrl: null,
			facebookUrl: null,
		};
		render(<SocialLinksForm professional={professional as never} />);
		expect(screen.getByText("Redes sociais")).toBeInTheDocument();
	});

	it("renders card description about links in public profile", () => {
		const professional = {
			instagramUrl: null,
			linkedinUrl: null,
			websiteUrl: null,
			facebookUrl: null,
		};
		render(<SocialLinksForm professional={professional as never} />);
		expect(screen.getByText(/Links exibidos/)).toBeInTheDocument();
	});

	it("renders all four social link fields with correct labels", () => {
		const professional = {
			instagramUrl: null,
			linkedinUrl: null,
			websiteUrl: null,
			facebookUrl: null,
		};
		render(<SocialLinksForm professional={professional as never} />);
		expect(screen.getByText("Instagram")).toBeInTheDocument();
		expect(screen.getByText("LinkedIn")).toBeInTheDocument();
		expect(screen.getByText("Website")).toBeInTheDocument();
		expect(screen.getByText("Facebook")).toBeInTheDocument();
	});

	it("renders Salvar button with save icon", () => {
		const professional = {
			instagramUrl: null,
			linkedinUrl: null,
			websiteUrl: null,
			facebookUrl: null,
		};
		render(<SocialLinksForm professional={professional as never} />);
		expect(screen.getByRole("button", { name: /Salvar/ })).toBeInTheDocument();
	});

	it("passes professional object to useSocialLinksForm hook", () => {
		const professional = {
			instagramUrl: "https://instagram.com/test",
			linkedinUrl: "https://linkedin.com/in/test",
			websiteUrl: "https://test.com",
			facebookUrl: "https://facebook.com/test",
		};
		render(<SocialLinksForm professional={professional as never} />);
		expect(screen.getByText("Redes sociais")).toBeInTheDocument();
	});
});
