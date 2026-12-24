import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { StatCard } from "./StatCard";

describe("StatCard", () => {
	it("renders the count value prominently", () => {
		render(<StatCard count={5} label="Confirmados" onActive={false} />);
		expect(screen.getByText("5")).toBeInTheDocument();
	});

	it("renders the label text below count", () => {
		render(<StatCard count={5} label="Confirmados" onActive={false} />);
		expect(screen.getByText("Confirmados")).toBeInTheDocument();
	});

	it("renders zero count correctly", () => {
		render(<StatCard count={0} label="Pendentes" onActive={false} />);
		expect(screen.getByText("0")).toBeInTheDocument();
	});

	it("renders three-digit count values", () => {
		render(<StatCard count={999} label="Total" onActive={false} />);
		expect(screen.getByText("999")).toBeInTheDocument();
	});

	it("calls onClick handler when card is clicked", async () => {
		const onClick = vi.fn();
		render(
			<StatCard
				count={3}
				label="Cancelados"
				onActive={false}
				onClick={onClick}
			/>,
		);
		await userEvent.click(screen.getByRole("button"));
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	it("renders as interactive button element", () => {
		render(<StatCard count={2} label="Test" onActive={false} />);
		const button = screen.getByRole("button");
		expect(button).toHaveAttribute("type", "button");
	});

	it("applies CONFIRMED status green styling", () => {
		const { container } = render(
			<StatCard
				count={2}
				label="Confirmados"
				type="CONFIRMED"
				onActive={false}
			/>,
		);
		const button = container.querySelector("button");
		expect(button?.className).toContain("bg-green-500/10");
		expect(button?.className).toContain("border-green-500/30");
	});

	it("applies PENDING status yellow styling", () => {
		const { container } = render(
			<StatCard count={1} label="Pendentes" type="PENDING" onActive={false} />,
		);
		const button = container.querySelector("button");
		expect(button?.className).toContain("bg-yellow-500/10");
		expect(button?.className).toContain("border-yellow-500/30");
	});

	it("applies CANCELED status red styling", () => {
		const { container } = render(
			<StatCard
				count={0}
				label="Cancelados"
				type="CANCELED"
				onActive={false}
			/>,
		);
		const button = container.querySelector("button");
		expect(button?.className).toContain("bg-red-500/10");
		expect(button?.className).toContain("border-red-500/30");
	});

	it("applies COMPLETED status blue styling", () => {
		const { container } = render(
			<StatCard
				count={10}
				label="Concluídos"
				type="COMPLETED"
				onActive={false}
			/>,
		);
		const button = container.querySelector("button");
		expect(button?.className).toContain("bg-blue-500/10");
		expect(button?.className).toContain("border-blue-500/30");
	});

	it("defaults to ALL status primary styling when no type specified", () => {
		const { container } = render(
			<StatCard count={7} label="Total" onActive={false} />,
		);
		const button = container.querySelector("button");
		expect(button?.className).toContain("bg-primary/10");
		expect(button?.className).toContain("border-primary/30");
	});

	it("applies ring styling when onActive is true", () => {
		const { container } = render(
			<StatCard count={4} label="Ativos" onActive={true} />,
		);
		const button = container.querySelector("button");
		expect(button?.className).toContain("ring-2");
		expect(button?.className).toContain("ring-primary/50");
		expect(button?.className).toContain("shadow-md");
	});

	it("removes ring styling when onActive is false", () => {
		const { container } = render(
			<StatCard count={4} label="Ativos" onActive={false} />,
		);
		const button = container.querySelector("button");
		expect(button?.className).not.toContain("ring-2");
	});

	it("renders with rounded borders", () => {
		const { container } = render(
			<StatCard count={5} label="Test" onActive={false} />,
		);
		const button = container.querySelector("button");
		expect(button?.className).toContain("rounded-2xl");
	});

	it("applies hover and transition animation classes", () => {
		const { container } = render(
			<StatCard count={5} label="Hover" onActive={false} />,
		);
		const button = container.querySelector("button");
		expect(button?.className).toContain("hover:scale-[1.02]");
		expect(button?.className).toContain("hover:shadow-lg");
		expect(button?.className).toContain("transition-all");
		expect(button?.className).toContain("duration-200");
	});

	it("renders indicator dot with status color", () => {
		const { container } = render(
			<StatCard count={2} label="Test" type="CONFIRMED" onActive={false} />,
		);
		const dot = container.querySelector("span.h-2\\.5");
		expect(dot).toHaveClass("bg-green-500");
	});

	it("renders count with bold typography styling", () => {
		const { container } = render(
			<StatCard count={5} label="Test" onActive={false} />,
		);
		const countElement = container.querySelector(".text-3xl");
		expect(countElement?.className).toContain("font-bold");
		expect(countElement?.className).toContain("tracking-tight");
	});

	it("renders label with muted secondary text color", () => {
		render(<StatCard count={5} label="Confirmados" onActive={false} />);
		const label = screen.getByText("Confirmados");
		expect(label?.className).toContain("text-muted-foreground");
		expect(label?.className).toContain("text-sm");
		expect(label?.className).toContain("font-medium");
	});

	it("renders flex layout with count and indicator dot", () => {
		const { container } = render(
			<StatCard count={8} label="Items" onActive={false} />,
		);
		const flexContainer = container.querySelector(".flex.items-center");
		expect(flexContainer).toBeInTheDocument();
		expect(flexContainer?.className).toContain("gap-3");
	});

	it("renders with padding and proper spacing", () => {
		const { container } = render(
			<StatCard count={5} label="Test" onActive={false} />,
		);
		const button = container.querySelector("button");
		expect(button?.className).toContain("p-4");
		expect(button?.className).toContain("gap-3");
	});

	it("supports count default of 0 when not specified", () => {
		render(<StatCard label="Defaults" onActive={false} />);
		expect(screen.getByText("0")).toBeInTheDocument();
	});

	it("renders with text-left alignment", () => {
		const { container } = render(
			<StatCard count={5} label="Test" onActive={false} />,
		);
		const button = container.querySelector("button");
		expect(button?.className).toContain("text-left");
	});
});
