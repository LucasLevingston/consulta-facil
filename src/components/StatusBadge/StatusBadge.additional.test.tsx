import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusBadge } from "./StatusBadge";

describe("StatusBadge - Additional Coverage", () => {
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

	it("applies correct classes to badge", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const badge = container.querySelector("span");
		expect(badge).toHaveClass("inline-flex");
		expect(badge).toHaveClass("rounded-full");
		expect(badge).toHaveClass("border");
	});

	it("renders colored dot indicator", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const dot = container.querySelector(".rounded-full.bg-current");
		expect(dot).toBeInTheDocument();
	});

	it("renders as inline element", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const badge = container.querySelector("span");
		expect(badge).toHaveClass("inline-flex");
	});

	it("contains gap between dot and text", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const badge = container.querySelector("span");
		expect(badge).toHaveClass("gap-1.5");
	});
});
