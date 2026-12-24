import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";

vi.mock("@/components/ui/form", () => ({
	FormField: ({
		render,
	}: {
		render: (arg: {
			field: { value: string | null; onChange: () => void };
		}) => React.ReactNode;
	}) =>
		render({
			field: { value: "", onChange: () => {} },
		}),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => null,
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({
		placeholder,
		...props
	}: {
		placeholder: string;
		[key: string]: unknown;
	}) => (
		<input data-testid="social-input" placeholder={placeholder} {...props} />
	),
}));

import { vi } from "vitest";
import type { UpdateSocialLinksInput } from "@/features/professionals";
import { SocialLinkField } from "./SocialLinkField";

function Harness() {
	const { control } = useForm<UpdateSocialLinksInput>({
		defaultValues: { instagram: "", linkedin: "" },
	});

	return (
		<SocialLinkField
			control={control}
			name="instagram"
			label="Instagram"
			placeholder="@usuario"
			icon={<span data-testid="ig-icon">ig</span>}
		/>
	);
}

describe("SocialLinkField", () => {
	it("renderiza o label", () => {
		render(<Harness />);
		expect(screen.getByText("Instagram")).toBeInTheDocument();
	});

	it("renderiza o input com placeholder", () => {
		render(<Harness />);
		expect(screen.getByTestId("social-input")).toHaveAttribute(
			"placeholder",
			"@usuario",
		);
	});

	it("renderiza o ícone fornecido", () => {
		render(<Harness />);
		expect(screen.getByTestId("ig-icon")).toBeInTheDocument();
	});

	it("renderiza label e ícone na mesma área", () => {
		render(<Harness />);
		expect(screen.getByText("Instagram")).toBeInTheDocument();
		expect(screen.getByTestId("ig-icon")).toBeInTheDocument();
	});
});
