import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusBadge } from "./StatusBadge";

describe("StatusBadge", () => {
	it("renders CONFIRMED status with correct label", () => {
		render(<StatusBadge status="CONFIRMED" />);
		expect(screen.getByText("Confirmada")).toBeInTheDocument();
	});

	it("renders PENDING status with correct label", () => {
		render(<StatusBadge status="PENDING" />);
		expect(screen.getByText("Pendente")).toBeInTheDocument();
	});

	it("renders CANCELED status with correct label", () => {
		render(<StatusBadge status="CANCELED" />);
		expect(screen.getByText("Cancelada")).toBeInTheDocument();
	});

	it("renders COMPLETED status with correct label", () => {
		render(<StatusBadge status="COMPLETED" />);
		expect(screen.getByText("Concluída")).toBeInTheDocument();
	});

	it("renders CHECKED_IN status with correct label", () => {
		render(<StatusBadge status="CHECKED_IN" />);
		expect(screen.getByText("Check-in feito")).toBeInTheDocument();
	});

	it("renders IN_PROGRESS status with correct label", () => {
		render(<StatusBadge status="IN_PROGRESS" />);
		expect(screen.getByText("Em atendimento")).toBeInTheDocument();
	});

	it("renders as span element", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		expect(container.querySelector("span")).toBeInTheDocument();
	});

	it("applies correct color classes for CONFIRMED status", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const span = container.querySelector("span");
		expect(span?.className).toContain("text-emerald-");
	});

	it("applies correct color classes for PENDING status", () => {
		const { container } = render(<StatusBadge status="PENDING" />);
		const span = container.querySelector("span");
		expect(span?.className).toContain("text-amber-");
	});

	it("applies correct color classes for CANCELED status", () => {
		const { container } = render(<StatusBadge status="CANCELED" />);
		const span = container.querySelector("span");
		expect(span?.className).toContain("text-red-");
	});

	it("renders with rounded-full badge styling", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const span = container.querySelector("span");
		expect(span?.className).toContain("rounded-full");
		expect(span?.className).toContain("border");
		expect(span?.className).toContain("px-2.5");
		expect(span?.className).toContain("py-1");
	});

	it("renders with dot indicator before text", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const dot = container.querySelector("span span");
		expect(dot).toBeInTheDocument();
		expect(dot?.className).toContain("h-1.5");
		expect(dot?.className).toContain("w-1.5");
		expect(dot?.className).toContain("rounded-full");
		expect(dot?.className).toContain("bg-current");
	});

	it("renders text with correct font styling", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const span = container.querySelector("span");
		expect(span?.className).toContain("text-xs");
		expect(span?.className).toContain("font-medium");
	});

	it("renders gap between dot and text", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const span = container.querySelector("span");
		expect(span?.className).toContain("gap-1.5");
	});
});
