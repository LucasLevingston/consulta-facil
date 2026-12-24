import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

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

vi.mock("@/components/ui/input", () => ({
	Input: ({
		type,
		placeholder,
		...props
	}: {
		type?: string;
		placeholder?: string;
		[key: string]: unknown;
	}) => (
		<input
			type={type || "text"}
			placeholder={placeholder}
			data-testid="input"
			{...props}
		/>
	),
}));

vi.mock("./BloodTypeSelect", () => ({
	BloodTypeSelect: () => (
		<div data-testid="blood-type-select">BloodTypeSelect</div>
	),
}));

vi.mock("@/features/patients", () => ({
	getBmiLabel: (bmi: number) => {
		if (bmi < 18.5) return "Baixo peso";
		if (bmi < 25) return "Peso normal";
		if (bmi < 30) return "Sobrepeso";
		return "Obesidade";
	},
}));

import { MedicalVitalsSection } from "./MedicalVitalsSection";

describe("MedicalVitalsSection", () => {
	// biome-ignore lint/correctness/noComponentHookFactories: test wrapper
	const Wrapper = () => {
		const form = useForm({
			defaultValues: { height: 1.75, weight: 70 },
		});
		return <MedicalVitalsSection control={form.control} bmi={null} />;
	};

	it("renderiza container com flex layout", () => {
		const { container } = render(<Wrapper />);
		const div = container.firstChild;
		expect(div).toHaveClass("flex", "flex-wrap", "items-end", "gap-4");
	});

	it("renderiza BloodTypeSelect component", () => {
		render(<Wrapper />);
		expect(screen.getByTestId("blood-type-select")).toBeInTheDocument();
	});

	it("renderiza campo de altura", () => {
		render(<Wrapper />);
		expect(screen.getByText("Altura (m)")).toBeInTheDocument();
	});

	it("renderiza campo de peso", () => {
		render(<Wrapper />);
		expect(screen.getByText("Peso (kg)")).toBeInTheDocument();
	});

	it("altura input tem type number", () => {
		const { container } = render(<Wrapper />);
		const inputs = container.querySelectorAll('input[type="number"]');
		expect(inputs.length).toBeGreaterThanOrEqual(2);
	});

	it("altura input tem placeholder correto", () => {
		const { container } = render(<Wrapper />);
		const heightInput = container.querySelector('input[placeholder="1.75"]');
		expect(heightInput).toBeInTheDocument();
	});

	it("peso input tem placeholder correto", () => {
		const { container } = render(<Wrapper />);
		const weightInput = container.querySelector('input[placeholder="70.0"]');
		expect(weightInput).toBeInTheDocument();
	});

	it("não renderiza IMC quando bmi é null", () => {
		render(<Wrapper />);
		expect(screen.queryByText(/IMC:/)).not.toBeInTheDocument();
	});

	it("renderiza IMC quando bmi tem valor", () => {
		// biome-ignore lint/correctness/noComponentHookFactories: test wrapper
		const BmiWrapper = () => {
			const form = useForm({
				defaultValues: { height: 1.75, weight: 70 },
			});
			return <MedicalVitalsSection control={form.control} bmi={23.5} />;
		};
		const { container } = render(<BmiWrapper />);
		expect(container.textContent).toContain("IMC:");
	});

	it("renderiza label de IMC com valor formatado", () => {
		// biome-ignore lint/correctness/noComponentHookFactories: test wrapper
		const BmiWrapper = () => {
			const form = useForm({
				defaultValues: { height: 1.75, weight: 70 },
			});
			return <MedicalVitalsSection control={form.control} bmi={23.5} />;
		};
		const { container } = render(<BmiWrapper />);
		expect(container.textContent).toContain("23");
	});

	it("renderiza form items para altura e peso", () => {
		render(<Wrapper />);
		const formItems = screen.getAllByTestId("form-item");
		expect(formItems.length).toBeGreaterThanOrEqual(2);
	});

	it("renderiza form controls", () => {
		render(<Wrapper />);
		const controls = screen.getAllByTestId("form-control");
		expect(controls.length).toBeGreaterThanOrEqual(2);
	});

	it("renderiza form messages", () => {
		render(<Wrapper />);
		const messages = screen.getAllByTestId("form-message");
		expect(messages.length).toBeGreaterThanOrEqual(2);
	});
});
