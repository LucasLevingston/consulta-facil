import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusBadge } from "./StatusBadge";

describe("StatusBadge Status Display", () => {
	it("displays CONFIRMED status with Confirmada label", () => {
		render(<StatusBadge status="CONFIRMED" />);
		expect(screen.getByText("Confirmada")).toBeInTheDocument();
	});

	it("displays PENDING status with Pendente label", () => {
		render(<StatusBadge status="PENDING" />);
		expect(screen.getByText("Pendente")).toBeInTheDocument();
	});

	it("displays CANCELED status with Cancelada label", () => {
		render(<StatusBadge status="CANCELED" />);
		expect(screen.getByText("Cancelada")).toBeInTheDocument();
	});

	it("displays COMPLETED status with Concluída label", () => {
		render(<StatusBadge status="COMPLETED" />);
		expect(screen.getByText("Concluída")).toBeInTheDocument();
	});

	it("displays CHECKED_IN status with Check-in feito label", () => {
		render(<StatusBadge status="CHECKED_IN" />);
		expect(screen.getByText("Check-in feito")).toBeInTheDocument();
	});

	it("displays IN_PROGRESS status with Em atendimento label", () => {
		render(<StatusBadge status="IN_PROGRESS" />);
		expect(screen.getByText("Em atendimento")).toBeInTheDocument();
	});

	it("renders as inline-flex span element", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const badge = container.querySelector("span");
		expect(badge).toBeInTheDocument();
		expect(badge?.className).toContain("inline-flex");
	});

	it("applies emerald color classes for CONFIRMED status", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const badge = container.querySelector("span");
		expect(badge?.className).toContain("text-emerald-");
		expect(badge?.className).toContain("border-emerald-");
	});

	it("applies amber color classes for PENDING status", () => {
		const { container } = render(<StatusBadge status="PENDING" />);
		const badge = container.querySelector("span");
		expect(badge?.className).toContain("text-amber-");
		expect(badge?.className).toContain("border-amber-");
	});

	it("applies red color classes for CANCELED status", () => {
		const { container } = render(<StatusBadge status="CANCELED" />);
		const badge = container.querySelector("span");
		expect(badge?.className).toContain("text-red-");
		expect(badge?.className).toContain("border-red-");
	});

	it("applies blue color classes for COMPLETED status", () => {
		const { container } = render(<StatusBadge status="COMPLETED" />);
		const badge = container.querySelector("span");
		expect(badge?.className).toContain("text-blue-");
		expect(badge?.className).toContain("border-blue-");
	});

	it("applies blue color classes for CHECKED_IN status", () => {
		const { container } = render(<StatusBadge status="CHECKED_IN" />);
		const badge = container.querySelector("span");
		expect(badge?.className).toContain("text-blue-");
	});

	it("applies purple color classes for IN_PROGRESS status", () => {
		const { container } = render(<StatusBadge status="IN_PROGRESS" />);
		const badge = container.querySelector("span");
		expect(badge?.className).toContain("text-purple-");
		expect(badge?.className).toContain("border-purple-");
	});

	it("renders with rounded-full badge styling", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const badge = container.querySelector("span");
		expect(badge).toHaveClass("rounded-full");
		expect(badge).toHaveClass("border");
		expect(badge).toHaveClass("px-2.5");
		expect(badge).toHaveClass("py-1");
	});

	it("renders colored dot indicator", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const dot = container.querySelector(".h-1\\.5");
		expect(dot).toBeInTheDocument();
		expect(dot).toHaveClass("rounded-full");
		expect(dot).toHaveClass("bg-current");
	});

	it("applies correct font styling", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const badge = container.querySelector("span");
		expect(badge).toHaveClass("text-xs");
		expect(badge).toHaveClass("font-medium");
	});

	it("applies correct spacing between dot and text", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const badge = container.querySelector("span");
		expect(badge).toHaveClass("gap-1.5");
		expect(badge).toHaveClass("items-center");
	});

	it("renders with inline-flex container for dot and text", () => {
		const { container } = render(<StatusBadge status="CONFIRMED" />);
		const badge = container.querySelector("span");
		expect(badge).toHaveClass("inline-flex");
	});

	it("displays dot with consistent styling across all statuses", () => {
		const statuses: Array<
			| "CONFIRMED"
			| "PENDING"
			| "CANCELED"
			| "COMPLETED"
			| "CHECKED_IN"
			| "IN_PROGRESS"
		> = [
			"CONFIRMED",
			"PENDING",
			"CANCELED",
			"COMPLETED",
			"CHECKED_IN",
			"IN_PROGRESS",
		];
		statuses.forEach((status) => {
			const { container } = render(<StatusBadge status={status} />);
			const dot = container.querySelector(".h-1\\.5.w-1\\.5");
			expect(dot).toBeInTheDocument();
		});
	});
});
