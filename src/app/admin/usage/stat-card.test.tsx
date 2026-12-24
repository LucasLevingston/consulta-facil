import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { StatCard } from "./stat-card";

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardContent: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => (
		<div data-testid="card-content" className={className}>
			{children}
		</div>
	),
}));

describe("StatCard", () => {
	it("should render title", () => {
		const icon = <span>Icon</span>;
		render(<StatCard title="Total Users" value="1,234" icon={icon} />);
		expect(screen.getByText("Total Users")).toBeInTheDocument();
	});

	it("should render numeric value", () => {
		const icon = <span>Icon</span>;
		render(<StatCard title="Revenue" value={5000} icon={icon} />);
		expect(screen.getByText("5000")).toBeInTheDocument();
	});

	it("should render string value", () => {
		const icon = <span>Icon</span>;
		render(<StatCard title="Status" value="Active" icon={icon} />);
		expect(screen.getByText("Active")).toBeInTheDocument();
	});

	it("should render subtitle when provided", () => {
		const icon = <span>Icon</span>;
		render(
			<StatCard
				title="Total Users"
				value="1,234"
				sub="+12% from last month"
				icon={icon}
			/>,
		);
		expect(screen.getByText("+12% from last month")).toBeInTheDocument();
	});

	it("should not render subtitle when not provided", () => {
		const icon = <span>Icon</span>;
		const { container } = render(
			<StatCard title="Total Users" value="1,234" icon={icon} />,
		);
		expect(container.textContent).not.toContain("+12%");
	});

	it("should render icon", () => {
		const icon = <span data-testid="custom-icon">IconSvg</span>;
		render(<StatCard title="Total" value="100" icon={icon} />);
		expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
	});

	it("should render Card component", () => {
		const icon = <span>Icon</span>;
		render(<StatCard title="Test" value="123" icon={icon} />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});

	it("should render CardContent with correct padding", () => {
		const icon = <span>Icon</span>;
		render(<StatCard title="Test" value="123" icon={icon} />);
		const cardContent = screen.getByTestId("card-content");
		expect(cardContent).toHaveClass("p-5");
	});

	it("should render all parts together", () => {
		const icon = <span data-testid="chart-icon">📊</span>;
		render(
			<StatCard
				title="Revenue"
				value="$42,500"
				sub="↑ 8% increase"
				icon={icon}
			/>,
		);
		expect(screen.getByText("Revenue")).toBeInTheDocument();
		expect(screen.getByText("$42,500")).toBeInTheDocument();
		expect(screen.getByText("↑ 8% increase")).toBeInTheDocument();
		expect(screen.getByTestId("chart-icon")).toBeInTheDocument();
	});

	it("should render title with correct styling element", () => {
		const icon = <span>Icon</span>;
		const { container } = render(
			<StatCard title="Users" value="500" icon={icon} />,
		);
		const titleElement = container.querySelector(
			"p.text-sm.text-muted-foreground",
		);
		expect(titleElement?.textContent).toBe("Users");
	});

	it("should render value with correct styling element", () => {
		const icon = <span>Icon</span>;
		const { container } = render(
			<StatCard title="Users" value="500" icon={icon} />,
		);
		const valueElement = container.querySelector(
			"p.text-2xl.font-bold.text-foreground",
		);
		expect(valueElement?.textContent).toBe("500");
	});

	it("should render subtitle with correct styling element when provided", () => {
		const icon = <span>Icon</span>;
		const { container } = render(
			<StatCard title="Users" value="500" sub="Last 30 days" icon={icon} />,
		);
		const subElement = container.querySelector(
			"p.text-xs.text-muted-foreground",
		);
		expect(subElement?.textContent).toBe("Last 30 days");
	});

	it("should handle empty string values", () => {
		const icon = <span>Icon</span>;
		render(<StatCard title="Empty" value="" icon={icon} />);
		expect(screen.getByText("Empty")).toBeInTheDocument();
	});

	it("should handle zero as value", () => {
		const icon = <span>Icon</span>;
		render(<StatCard title="Count" value={0} icon={icon} />);
		expect(screen.getByText("0")).toBeInTheDocument();
	});

	it("should handle complex icon elements", () => {
		const icon = (
			<div data-testid="complex-icon">
				<span>Complex</span>
				<span>Icon</span>
			</div>
		);
		render(<StatCard title="Test" value="100" icon={icon} />);
		expect(screen.getByTestId("complex-icon")).toBeInTheDocument();
		expect(screen.getByText("Complex")).toBeInTheDocument();
	});
});
