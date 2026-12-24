import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusBadge } from "./StatusBadge";

describe("StatusBadge - Rendering Tests", () => {
	it("should render CONFIRMED status correctly", () => {
		render(<StatusBadge status="CONFIRMED" />);
		expect(screen.getByText("Confirmada")).toBeInTheDocument();
	});

	it("should render CHECKED_IN status correctly", () => {
		render(<StatusBadge status="CHECKED_IN" />);
		expect(screen.getByText("Check-in feito")).toBeInTheDocument();
	});

	it("should render IN_PROGRESS status correctly", () => {
		render(<StatusBadge status="IN_PROGRESS" />);
		expect(screen.getByText("Em atendimento")).toBeInTheDocument();
	});

	it("should render PENDING status correctly", () => {
		render(<StatusBadge status="PENDING" />);
		expect(screen.getByText("Pendente")).toBeInTheDocument();
	});

	it("should render CANCELED status correctly", () => {
		render(<StatusBadge status="CANCELED" />);
		expect(screen.getByText("Cancelada")).toBeInTheDocument();
	});

	it("should render COMPLETED status correctly", () => {
		render(<StatusBadge status="COMPLETED" />);
		expect(screen.getByText("Concluída")).toBeInTheDocument();
	});

	it("should render as inline-flex element", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const span = container.querySelector("span");
		expect(span).toHaveClass("inline-flex");
	});

	it("should have rounded-full border styling", () => {
		const { container } = render(<StatusBadge status="PENDING" />);
		const span = container.querySelector("span");
		expect(span).toHaveClass("rounded-full", "border");
	});

	it("should render status indicator dot", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const dot = container.querySelector(".h-1\\.5");
		expect(dot).toBeInTheDocument();
		expect(dot).toHaveClass("rounded-full", "bg-current");
	});

	it("should render with correct text size", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const span = container.querySelector("span");
		expect(span).toHaveClass("text-xs", "font-medium");
	});

	it("should apply CONFIRMED color classes", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const span = container.querySelector("span");
		expect(span).toHaveClass("border-emerald-500/30", "text-emerald-600");
	});

	it("should apply IN_PROGRESS color classes", () => {
		const { container } = render(<StatusBadge status="IN_PROGRESS" />);
		const span = container.querySelector("span");
		expect(span).toHaveClass("border-purple-500/30", "text-purple-600");
	});

	it("should apply CANCELED color classes", () => {
		const { container } = render(<StatusBadge status="CANCELED" />);
		const span = container.querySelector("span");
		expect(span).toHaveClass("border-red-500/30", "text-red-600");
	});

	it("should render gap between dot and label", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const span = container.querySelector("span");
		expect(span).toHaveClass("gap-1.5");
	});

	it("should render with padding", () => {
		const { container } = render(<StatusBadge status="PENDING" />);
		const span = container.querySelector("span");
		expect(span).toHaveClass("px-2.5", "py-1");
	});

	it("should render all statuses with correct structure", () => {
		const statuses: Array<
			| "CONFIRMED"
			| "CHECKED_IN"
			| "IN_PROGRESS"
			| "PENDING"
			| "CANCELED"
			| "COMPLETED"
		> = [
			"CONFIRMED",
			"CHECKED_IN",
			"IN_PROGRESS",
			"PENDING",
			"CANCELED",
			"COMPLETED",
		];

		statuses.forEach((status) => {
			const { container } = render(<StatusBadge status={status} />);
			const span = container.querySelector("span");
			const dot = span?.querySelector(".h-1\\.5");
			expect(span).toHaveClass(
				"inline-flex",
				"items-center",
				"rounded-full",
				"border",
			);
			expect(dot).toBeInTheDocument();
		});
	});
});
