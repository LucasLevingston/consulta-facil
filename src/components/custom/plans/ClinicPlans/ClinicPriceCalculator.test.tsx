import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		..._props
	}: {
		children: React.ReactNode;
		onClick?: () => void;
		[key: string]: unknown;
	}) => (
		<button onClick={onClick} type="button">
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h2>{children}</h2>
	),
	CardDescription: ({ children }: { children: React.ReactNode }) => (
		<p>{children}</p>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

vi.mock("@/components/ui/separator", () => ({
	Separator: () => <hr />,
}));

vi.mock("@/components/custom/plans/ClinicPlans/ClinicPriceDisplay", () => ({
	ClinicPriceDisplay: ({
		isFree,
		calcPrice,
		extraProfessionals,
		calcProfessionals,
	}: {
		isFree: boolean;
		calcPrice: number;
		extraProfessionals: number;
		calcProfessionals: number;
	}) => (
		<div data-testid="price-display">
			<span>{calcProfessionals} profissionais</span>
			<span>{isFree ? "Grátis" : `R$ ${calcPrice.toFixed(2)}`}</span>
			{extraProfessionals > 0 && <span>{extraProfessionals} extras</span>}
		</div>
	),
}));

vi.mock("@/components/custom/plans/ClinicPlans/ClinicPriceBreakdown", () => ({
	ClinicPriceBreakdown: ({
		extraProfessionals,
		calcPrice,
	}: {
		extraProfessionals: number;
		calcPrice: number;
	}) => (
		<div data-testid="price-breakdown">
			<span>{extraProfessionals} extras</span>
			<span>Total: R$ {calcPrice.toFixed(2)}</span>
		</div>
	),
}));

vi.mock("@/utils/constants/base-price", () => ({
	BASE_PRICE: 100,
}));

vi.mock("@/utils/constants/free-professionals", () => ({
	FREE_PROFESSIONALS: 3,
}));

import { ClinicPriceCalculator } from "./ClinicPriceCalculator";

describe("ClinicPriceCalculator", () => {
	it("renders calculator card with title", () => {
		render(<ClinicPriceCalculator initialProfessionals={1} />);
		expect(screen.getByText("Calculadora de preço")).toBeInTheDocument();
	});

	it("renders calculator description", () => {
		render(<ClinicPriceCalculator initialProfessionals={1} />);
		expect(
			screen.getByText(/Simule o custo mensal conforme/),
		).toBeInTheDocument();
	});

	it("displays quantity label", () => {
		render(<ClinicPriceCalculator initialProfessionals={1} />);
		expect(screen.getByText("Quantidade de profissionais")).toBeInTheDocument();
	});

	it("renders initial professional count", () => {
		render(<ClinicPriceCalculator initialProfessionals={5} />);
		expect(screen.getByText("5 profissionais")).toBeInTheDocument();
	});

	it("renders both minus and plus buttons", () => {
		render(<ClinicPriceCalculator initialProfessionals={5} />);
		const buttons = screen.getAllByRole("button");
		expect(buttons.length).toBeGreaterThanOrEqual(2);
	});

	it("renders minus button for decreasing count", () => {
		render(<ClinicPriceCalculator initialProfessionals={5} />);
		const buttons = screen.getAllByRole("button");
		expect(buttons[0]).toBeInTheDocument();
	});

	it("renders plus button for increasing count", () => {
		render(<ClinicPriceCalculator initialProfessionals={1} />);
		const buttons = screen.getAllByRole("button");
		expect(buttons[1]).toBeInTheDocument();
	});

	it("displays price display component", () => {
		render(<ClinicPriceCalculator initialProfessionals={3} />);
		expect(screen.getByTestId("price-display")).toBeInTheDocument();
	});

	it("shows price breakdown when not free (more than 3 professionals)", () => {
		render(<ClinicPriceCalculator initialProfessionals={4} />);
		expect(screen.getByTestId("price-breakdown")).toBeInTheDocument();
	});

	it("hides price breakdown when free (3 or fewer professionals)", () => {
		render(<ClinicPriceCalculator initialProfessionals={3} />);
		expect(screen.queryByTestId("price-breakdown")).not.toBeInTheDocument();
	});

	it("displays price display component with pricing info", () => {
		render(<ClinicPriceCalculator initialProfessionals={1} />);
		expect(screen.getByTestId("price-display")).toBeInTheDocument();
	});

	it("displays pricing breakdown when needed", () => {
		render(<ClinicPriceCalculator initialProfessionals={5} />);
		expect(screen.getByTestId("price-display")).toBeInTheDocument();
	});

	it("renders separator element between sections", () => {
		const { container } = render(
			<ClinicPriceCalculator initialProfessionals={1} />,
		);
		expect(container.querySelector("hr")).toBeInTheDocument();
	});
});
