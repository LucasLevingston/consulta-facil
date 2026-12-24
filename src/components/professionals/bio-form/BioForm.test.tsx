import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Save: () => <span data-testid="save-icon">💾</span>,
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		type,
		disabled,
		children,
		onClick,
		...props
	}: {
		type?: string;
		disabled?: boolean;
		children: React.ReactNode;
		onClick?: () => void;
		[key: string]: unknown;
	}) => (
		<button type={type} disabled={disabled} onClick={onClick} {...props}>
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

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form">{children}</div>
	),
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-control">{children}</div>
	),
	FormField: ({
		render: renderField,
	}: {
		render: (params: {
			field: {
				name: string;
				value: string;
				onChange: (value: string) => void;
			};
		}) => React.ReactNode;
	}) => (
		<div data-testid="form-field">
			{renderField({
				field: {
					name: "bio",
					value: "",
					onChange: vi.fn(),
				},
			})}
		</div>
	),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-item">{children}</div>
	),
	FormMessage: () => <div data-testid="form-message" />,
}));

vi.mock("@/components/ui/textarea", () => ({
	Textarea: ({
		placeholder,
		value,
		onChange,
		..._props
	}: {
		placeholder?: string;
		value?: string;
		onChange?: (e: { target: { value: string } }) => void;
		[key: string]: unknown;
	}) => (
		<textarea placeholder={placeholder} value={value} onChange={onChange} />
	),
}));

vi.mock("./use-update-bio", () => ({
	useUpdateBio: () => ({
		mutate: vi.fn(),
		isPending: false,
	}),
}));

import { BioForm } from "./BioForm";

describe("BioForm", () => {
	const mockProfessional = {
		id: "prof-123",
		bio: "Médico com 10 anos de experiência",
	};

	it("renders card with title", () => {
		render(<BioForm professional={mockProfessional} />);
		expect(screen.getByTestId("card-title")).toHaveTextContent("Sobre mim");
	});

	it("renders card description", () => {
		render(<BioForm professional={mockProfessional} />);
		expect(screen.getByTestId("card-description")).toHaveTextContent(
			"Apresentação exibida no seu perfil público. Máx. 1000 caracteres.",
		);
	});

	it("renders form element", () => {
		render(<BioForm professional={mockProfessional} />);
		expect(screen.getByTestId("form")).toBeInTheDocument();
	});

	it("renders textarea with placeholder", () => {
		render(<BioForm professional={mockProfessional} />);
		expect(
			screen.getByPlaceholderText(
				"Conte um pouco sobre sua formação, experiência e abordagem...",
			),
		).toBeInTheDocument();
	});

	it("renders save button", () => {
		render(<BioForm professional={mockProfessional} />);
		expect(screen.getByRole("button", { name: /Salvar/ })).toBeInTheDocument();
	});

	it("renders save icon", () => {
		render(<BioForm professional={mockProfessional} />);
		expect(screen.getByTestId("save-icon")).toBeInTheDocument();
	});

	it("displays character count", () => {
		render(<BioForm professional={mockProfessional} />);
		expect(screen.getByText(/\/1000/)).toBeInTheDocument();
	});

	it("renders form field", () => {
		render(<BioForm professional={mockProfessional} />);
		expect(screen.getByTestId("form-field")).toBeInTheDocument();
	});

	it("renders form item", () => {
		render(<BioForm professional={mockProfessional} />);
		expect(screen.getByTestId("form-item")).toBeInTheDocument();
	});

	it("renders form control", () => {
		render(<BioForm professional={mockProfessional} />);
		expect(screen.getByTestId("form-control")).toBeInTheDocument();
	});

	it("renders form message", () => {
		render(<BioForm professional={mockProfessional} />);
		expect(screen.getByTestId("form-message")).toBeInTheDocument();
	});

	it("displays empty bio when professional has no bio", () => {
		const prof = { ...mockProfessional, bio: null };
		render(<BioForm professional={prof} />);
		const textarea = screen.getByPlaceholderText(
			"Conte um pouco sobre sua formação, experiência e abordagem...",
		);
		expect(textarea).toHaveValue("");
	});
});
