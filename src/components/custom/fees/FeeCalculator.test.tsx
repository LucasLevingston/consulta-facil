import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Calculator: () => <div>calculator</div>,
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h2>{children}</h2>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({
		value,
		onChange,
		...props
	}: {
		value: number;
		onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
		[key: string]: unknown;
	}) => <input type="number" value={value} onChange={onChange} {...props} />,
}));

vi.mock("@/components/ui/label", () => ({
	Label: ({
		children,
		...props
	}: {
		children: React.ReactNode;
		[key: string]: unknown;
	}) => <div {...props}>{children}</div>,
}));

vi.mock("@/components/ui/switch", () => ({
	Switch: ({
		checked,
		onCheckedChange,
		...props
	}: {
		checked: boolean;
		onCheckedChange: (v: boolean) => void;
		[key: string]: unknown;
	}) => (
		<input
			type="checkbox"
			checked={checked}
			onChange={(e) => onCheckedChange(e.target.checked)}
			{...props}
		/>
	),
}));

vi.mock("./FeeComparisonTable", () => ({
	FeeComparisonTable: ({ comparison }: { comparison: unknown }) => (
		<div data-testid="fee-comparison-table">{String(comparison)}</div>
	),
}));

vi.mock("./use-fee-config", () => ({
	useFeeConfig: vi.fn(),
}));

import { FeeCalculator } from "./FeeCalculator";
import { useFeeConfig } from "./use-fee-config";

const mockUseFeeConfig = vi.mocked(useFeeConfig);

describe("FeeCalculator", () => {
	const mockConfig = {
		planName: "Pro",
		platformFeeRate: 0.1,
	};

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders nothing when config is loading", () => {
		mockUseFeeConfig.mockReturnValue({ data: null } as never);
		const { container } = render(<FeeCalculator />);
		expect(container.firstChild).toBeNull();
	});

	it("renders calculator card when config loaded", () => {
		mockUseFeeConfig.mockReturnValue({ data: mockConfig } as never);
		render(<FeeCalculator />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
		expect(screen.getByText("Calculadora de Taxas")).toBeInTheDocument();
	});

	it("renders input field for consultation amount", () => {
		mockUseFeeConfig.mockReturnValue({ data: mockConfig } as never);
		render(<FeeCalculator />);
		const input = screen.getByDisplayValue("250");
		expect(input).toBeInTheDocument();
		expect(input).toHaveAttribute("type", "number");
	});

	it("updates amount when input changes", async () => {
		mockUseFeeConfig.mockReturnValue({ data: mockConfig } as never);
		render(<FeeCalculator />);
		const input = screen.getByDisplayValue("250") as HTMLInputElement;
		await userEvent.clear(input);
		await userEvent.type(input, "500");
		expect(input.value).toBe("500");
	});

	it("renders toggle for professional absorbs fees", () => {
		mockUseFeeConfig.mockReturnValue({ data: mockConfig } as never);
		render(<FeeCalculator />);
		expect(screen.getByRole("checkbox")).toBeChecked();
		expect(screen.getByText("Profissional absorve taxas")).toBeInTheDocument();
	});

	it("displays platform fee rate from config", () => {
		mockUseFeeConfig.mockReturnValue({ data: mockConfig } as never);
		render(<FeeCalculator />);
		expect(screen.getByText("Pro")).toBeInTheDocument();
		expect(screen.getByText(/10[,.]00%/)).toBeInTheDocument();
	});

	it("renders fee comparison table when config available", () => {
		mockUseFeeConfig.mockReturnValue({ data: mockConfig } as never);
		render(<FeeCalculator />);
		expect(screen.getByTestId("fee-comparison-table")).toBeInTheDocument();
	});

	it("toggles professional absorbs fees", async () => {
		mockUseFeeConfig.mockReturnValue({ data: mockConfig } as never);
		render(<FeeCalculator />);
		const toggle = screen.getByRole("checkbox");
		expect(toggle).toBeChecked();
		await userEvent.click(toggle);
		expect(toggle).not.toBeChecked();
	});

	it("displays correct label text based on absorbs state", () => {
		mockUseFeeConfig.mockReturnValue({ data: mockConfig } as never);
		render(<FeeCalculator />);
		expect(screen.getByText("Profissional absorve taxas")).toBeInTheDocument();
	});
});
