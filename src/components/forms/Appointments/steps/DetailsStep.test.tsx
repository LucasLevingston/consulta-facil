import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		children,
		variant,
		className,
	}: {
		children: React.ReactNode;
		variant?: string;
		className?: string;
	}) => <span className={`badge ${variant} ${className}`}>{children}</span>,
}));

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: Record<string, unknown>) => <div>{children}</div>,
	FormField: ({
		render,
	}: {
		render: (config: {
			field: { value: string; onChange: (value: string) => void };
		}) => React.ReactNode;
	}) => (
		<div data-testid="form-field">
			{render({
				field: {
					value: "",
					onChange: vi.fn(),
				},
			})}
		</div>
	),
	FormItem: ({ children }: Record<string, unknown>) => <div>{children}</div>,
	FormLabel: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => (
		// biome-ignore lint/a11y/noLabelWithoutControl: mock
		<label className={className}>{children}</label>
	),
	FormMessage: () => <span />,
}));

vi.mock("@/components/ui/textarea", () => ({
	Textarea: (props: Record<string, unknown>) => (
		<textarea
			{...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
		/>
	),
}));

vi.mock("lucide-react", () => ({
	FileText: () => <div data-testid="file-text-icon" />,
}));

import { DetailsStep } from "./DetailsStep";

describe("DetailsStep", () => {
	const mockControl = {
		getFieldState: vi.fn(),
		fieldDescriptions: {},
		register: vi.fn(),
		unregister: vi.fn(),
		watch: vi.fn(),
		control: {},
	} as unknown;

	it("renderiza título da seção", () => {
		render(<DetailsStep control={mockControl} />);
		expect(screen.getByText("Detalhes")).toBeInTheDocument();
	});

	it("renderiza badge Opcional", () => {
		render(<DetailsStep control={mockControl} />);
		expect(screen.getByText("Opcional")).toBeInTheDocument();
	});

	it("renderiza número de passo por padrão como 5", () => {
		const { container } = render(<DetailsStep control={mockControl} />);
		expect(container.textContent).toContain("5");
	});

	it("renderiza número de passo customizado", () => {
		const { container } = render(
			<DetailsStep control={mockControl} step={4} />,
		);
		expect(container.textContent).toContain("4");
	});

	it("renderiza label de motivo da consulta", () => {
		render(<DetailsStep control={mockControl} />);
		expect(screen.getByText("Motivo da consulta")).toBeInTheDocument();
	});

	it("renderiza placeholder para motivo da consulta", () => {
		render(<DetailsStep control={mockControl} />);
		const textareas = screen.getAllByRole("textbox");
		expect(textareas[0]).toHaveAttribute(
			"placeholder",
			expect.stringContaining("dor de cabeça"),
		);
	});

	it("renderiza label de observações adicionais", () => {
		render(<DetailsStep control={mockControl} />);
		expect(screen.getByText("Observações adicionais")).toBeInTheDocument();
	});

	it("renderiza placeholder para observações adicionais", () => {
		render(<DetailsStep control={mockControl} />);
		const textareas = screen.getAllByRole("textbox");
		expect(textareas[1]).toHaveAttribute(
			"placeholder",
			expect.stringContaining("alergias"),
		);
	});

	it("renderiza ícone de arquivo", () => {
		render(<DetailsStep control={mockControl} />);
		const icons = screen.getAllByTestId("file-text-icon");
		expect(icons.length).toBeGreaterThan(0);
	});

	it("renderiza contêiner com espaçamento", () => {
		const { container } = render(<DetailsStep control={mockControl} />);
		const div = container.firstChild;
		expect(div).toHaveClass("space-y-3");
	});

	it("renderiza círculo do passo com classe bg-primary", () => {
		const { container } = render(<DetailsStep control={mockControl} />);
		const stepCircle = container.querySelector(".bg-primary");
		expect(stepCircle).toBeInTheDocument();
	});

	it("renderiza textarea com maxLength 500 para motivo", () => {
		render(<DetailsStep control={mockControl} />);
		const textareas = screen.getAllByRole("textbox");
		expect(textareas[0]).toHaveAttribute("maxLength", "500");
	});

	it("renderiza counter de caracteres", () => {
		const { container } = render(<DetailsStep control={mockControl} />);
		const counter = container.querySelector(
			".text-xs.text-muted-foreground.ml-auto",
		);
		expect(counter?.textContent).toContain("/500");
	});

	it("renderiza dois FormField", () => {
		render(<DetailsStep control={mockControl} />);
		expect(screen.getAllByTestId("form-field")).toHaveLength(2);
	});
});
