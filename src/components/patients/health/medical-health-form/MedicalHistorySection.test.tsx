import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		type,
		...props
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		type?: string;
		[key: string]: unknown;
	}) => (
		<button
			type={type || "button"}
			disabled={disabled}
			data-testid="button"
			{...props}
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-control">{children}</div>
	),
	FormField: ({
		render: renderFn,
	}: {
		render: (props: {
			field: { onChange: (v: unknown) => void; value: unknown };
		}) => React.ReactNode;
	}) =>
		renderFn({
			field: { onChange: vi.fn(), value: "" },
		}),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-item">{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => <span data-testid="form-message" />,
}));

vi.mock("@/components/ui/textarea", () => ({
	Textarea: ({
		placeholder,
		...props
	}: {
		placeholder?: string;
		[key: string]: unknown;
	}) => (
		<textarea placeholder={placeholder} data-testid="textarea" {...props} />
	),
}));

vi.mock("lucide-react", () => ({
	Save: () => <span data-testid="save-icon">Save</span>,
}));

import { MedicalHistorySection } from "./MedicalHistorySection";

describe("MedicalHistorySection", () => {
	// biome-ignore lint/correctness/noComponentHookFactories: test wrapper
	const Wrapper = () => {
		const form = useForm({
			defaultValues: {
				allergies: "",
				currentMedication: "",
				pastMedicalHistory: "",
				familyMedicalHistory: "",
			},
		});
		return <MedicalHistorySection control={form.control} isPending={false} />;
	};

	it("renderiza fragmento com múltiplos campos", () => {
		render(<Wrapper />);
		expect(screen.getAllByTestId("form-item").length).toBeGreaterThanOrEqual(4);
	});

	it("renderiza campo de alergias", () => {
		render(<Wrapper />);
		expect(screen.getByText("Alergias")).toBeInTheDocument();
	});

	it("renderiza campo de medicações atuais", () => {
		render(<Wrapper />);
		expect(screen.getByText("Medicações atuais")).toBeInTheDocument();
	});

	it("renderiza campo de histórico de saúde anterior", () => {
		render(<Wrapper />);
		expect(screen.getByText("Histórico de saúde anterior")).toBeInTheDocument();
	});

	it("renderiza campo de histórico de saúde familiar", () => {
		render(<Wrapper />);
		expect(screen.getByText("Histórico de saúde familiar")).toBeInTheDocument();
	});

	it("renderiza textarea para alergias", () => {
		const { container } = render(<Wrapper />);
		const textareas = container.querySelectorAll("textarea");
		expect(textareas.length).toBeGreaterThanOrEqual(4);
	});

	it("textarea de alergias tem placeholder correto", () => {
		const { container } = render(<Wrapper />);
		const allergyTextarea = container.querySelector(
			'textarea[placeholder="Penicilina, amendoim..."]',
		);
		expect(allergyTextarea).toBeInTheDocument();
	});

	it("textarea de medicações tem placeholder correto", () => {
		const { container } = render(<Wrapper />);
		const medicationTextarea = container.querySelector(
			'textarea[placeholder="Ibuprofeno 200mg..."]',
		);
		expect(medicationTextarea).toBeInTheDocument();
	});

	it("renderiza submit button", () => {
		render(<Wrapper />);
		expect(screen.getByRole("button", { name: /Salvar/i })).toBeInTheDocument();
	});

	it("submit button tem type submit", () => {
		render(<Wrapper />);
		const button = screen.getByRole("button", { name: /Salvar/i });
		expect(button).toHaveAttribute("type", "submit");
	});

	it("renderiza save icon", () => {
		render(<Wrapper />);
		expect(screen.getByTestId("save-icon")).toBeInTheDocument();
	});

	it("renderiza form controls para cada campo", () => {
		render(<Wrapper />);
		const controls = screen.getAllByTestId("form-control");
		expect(controls.length).toBeGreaterThanOrEqual(4);
	});

	it("renderiza form messages para validação", () => {
		render(<Wrapper />);
		const messages = screen.getAllByTestId("form-message");
		expect(messages.length).toBeGreaterThanOrEqual(4);
	});

	it("button exibe 'Salvando...' quando isPending é true", () => {
		// biome-ignore lint/correctness/noComponentHookFactories: test wrapper
		const SavingWrapper = () => {
			const form = useForm({
				defaultValues: {
					allergies: "",
					currentMedication: "",
					pastMedicalHistory: "",
					familyMedicalHistory: "",
				},
			});
			return <MedicalHistorySection control={form.control} isPending={true} />;
		};
		render(<SavingWrapper />);
		expect(screen.getByText("Salvando...")).toBeInTheDocument();
	});

	it("renderiza textarea com placeholder para histórico anterior", () => {
		const { container } = render(<Wrapper />);
		const historyTextarea = container.querySelector(
			'textarea[placeholder="Cirurgias, diagnósticos anteriores..."]',
		);
		expect(historyTextarea).toBeInTheDocument();
	});

	it("renderiza textarea com placeholder para histórico familiar", () => {
		const { container } = render(<Wrapper />);
		const familyTextarea = container.querySelector(
			'textarea[placeholder="Doenças hereditárias..."]',
		);
		expect(familyTextarea).toBeInTheDocument();
	});
});
