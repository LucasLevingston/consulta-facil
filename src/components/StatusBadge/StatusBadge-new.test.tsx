import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusBadge } from "./StatusBadge";

describe("StatusBadge", () => {
	it("renders badge for CONFIRMED status", () => {
		render(<StatusBadge status="CONFIRMED" />);

		expect(screen.getByText("Confirmada")).toBeInTheDocument();
	});

	it("renders badge for CHECKED_IN status", () => {
		render(<StatusBadge status="CHECKED_IN" />);

		expect(screen.getByText("Check-in feito")).toBeInTheDocument();
	});

	it("renders badge for IN_PROGRESS status", () => {
		render(<StatusBadge status="IN_PROGRESS" />);

		expect(screen.getByText("Em atendimento")).toBeInTheDocument();
	});

	it("renders badge for PENDING status", () => {
		render(<StatusBadge status="PENDING" />);

		expect(screen.getByText("Pendente")).toBeInTheDocument();
	});

	it("renders badge for CANCELED status", () => {
		render(<StatusBadge status="CANCELED" />);

		expect(screen.getByText("Cancelada")).toBeInTheDocument();
	});

	it("renders badge for COMPLETED status", () => {
		render(<StatusBadge status="COMPLETED" />);

		expect(screen.getByText("Concluída")).toBeInTheDocument();
	});

	it("applies correct styles for CONFIRMED status", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);

		const span = container.querySelector("span");
		expect(span).toHaveClass("border-emerald-500/30");
		expect(span).toHaveClass("text-emerald-600");
	});

	it("applies correct styles for PENDING status", () => {
		const { container } = render(<StatusBadge status="PENDING" />);

		const span = container.querySelector("span");
		expect(span).toHaveClass("border-amber-500/30");
		expect(span).toHaveClass("text-amber-600");
	});

	it("applies correct styles for CANCELED status", () => {
		const { container } = render(<StatusBadge status="CANCELED" />);

		const span = container.querySelector("span");
		expect(span).toHaveClass("border-red-500/30");
		expect(span).toHaveClass("text-red-600");
	});

	it("applies correct styles for IN_PROGRESS status", () => {
		const { container } = render(<StatusBadge status="IN_PROGRESS" />);

		const span = container.querySelector("span");
		expect(span).toHaveClass("border-purple-500/30");
		expect(span).toHaveClass("text-purple-600");
	});

	it("applies correct styles for CHECKED_IN status", () => {
		const { container } = render(<StatusBadge status="CHECKED_IN" />);

		const span = container.querySelector("span");
		expect(span).toHaveClass("border-blue-500/30");
	});

	it("applies common badge styles", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);

		const span = container.querySelector("span");
		expect(span).toHaveClass("inline-flex");
		expect(span).toHaveClass("items-center");
		expect(span).toHaveClass("rounded-full");
		expect(span).toHaveClass("border");
		expect(span).toHaveClass("text-xs");
		expect(span).toHaveClass("font-medium");
	});

	it("renders colored dot indicator", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);

		const dot = container.querySelector("span span");
		expect(dot).toBeInTheDocument();
		expect(dot).toHaveClass("h-1.5");
		expect(dot).toHaveClass("w-1.5");
		expect(dot).toHaveClass("rounded-full");
	});

	it("uses PENDING as fallback for unknown status", () => {
		render(<StatusBadge status={"UNKNOWN" as never} />);

		expect(screen.getByText("Pendente")).toBeInTheDocument();
	});

	it("renders as a span element", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);

		const span = container.firstChild;
		expect(span?.nodeName).toBe("SPAN");
	});

	it("displays both status text and dot indicator", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);

		const span = container.querySelector("span");
		expect(span?.textContent).toContain("Confirmada");
		expect(container.querySelectorAll("span span").length).toBeGreaterThan(0);
	});
});
