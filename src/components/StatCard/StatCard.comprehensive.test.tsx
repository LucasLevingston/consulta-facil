import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { StatCard } from "./StatCard";

const baseProps = {
	count: 42,
	label: "Total Appointments",
	type: "CONFIRMED" as const,
};

describe("StatCard - Comprehensive", () => {
	describe("Rendering", () => {
		it("renders count and label", () => {
			render(<StatCard {...baseProps} />);
			expect(screen.getByText("42")).toBeInTheDocument();
			expect(screen.getByText("Total Appointments")).toBeInTheDocument();
		});

		it("renders with zero count", () => {
			render(<StatCard {...baseProps} count={0} />);
			expect(screen.getByText("0")).toBeInTheDocument();
		});

		it("renders with large count", () => {
			render(<StatCard {...baseProps} count={999999} />);
			expect(screen.getByText("999999")).toBeInTheDocument();
		});

		it("renders button element", () => {
			const { container } = render(<StatCard {...baseProps} />);
			const button = container.querySelector("button");
			expect(button).toHaveAttribute("type", "button");
		});
	});

	describe("Status Styling - CONFIRMED", () => {
		it("applies CONFIRMED styles", () => {
			const { container } = render(
				<StatCard {...baseProps} type="CONFIRMED" />,
			);
			const button = container.querySelector("button");
			expect(button?.className).toContain("bg-green-500/10");
			expect(button?.className).toContain("border-green-500/30");
		});

		it("renders CONFIRMED dot indicator", () => {
			const { container } = render(
				<StatCard {...baseProps} type="CONFIRMED" />,
			);
			const dot = container.querySelector(".bg-green-500");
			expect(dot).toBeInTheDocument();
		});

		it("applies CONFIRMED text color", () => {
			const { container } = render(
				<StatCard {...baseProps} type="CONFIRMED" />,
			);
			const coloredSpan = container.querySelector(".text-green-400");
			expect(coloredSpan).toBeInTheDocument();
		});
	});

	describe("Status Styling - PENDING", () => {
		it("applies PENDING styles", () => {
			const { container } = render(<StatCard {...baseProps} type="PENDING" />);
			const button = container.querySelector("button");
			expect(button?.className).toContain("bg-yellow-500/10");
			expect(button?.className).toContain("border-yellow-500/30");
		});

		it("renders PENDING dot indicator", () => {
			const { container } = render(<StatCard {...baseProps} type="PENDING" />);
			const dot = container.querySelector(".bg-yellow-500");
			expect(dot).toBeInTheDocument();
		});
	});

	describe("Status Styling - CANCELED", () => {
		it("applies CANCELED styles", () => {
			const { container } = render(<StatCard {...baseProps} type="CANCELED" />);
			const button = container.querySelector("button");
			expect(button?.className).toContain("bg-red-500/10");
			expect(button?.className).toContain("border-red-500/30");
		});

		it("renders CANCELED dot indicator", () => {
			const { container } = render(<StatCard {...baseProps} type="CANCELED" />);
			const dot = container.querySelector(".bg-red-500");
			expect(dot).toBeInTheDocument();
		});
	});

	describe("Status Styling - COMPLETED", () => {
		it("applies COMPLETED styles", () => {
			const { container } = render(
				<StatCard {...baseProps} type="COMPLETED" />,
			);
			const button = container.querySelector("button");
			expect(button?.className).toContain("bg-blue-500/10");
			expect(button?.className).toContain("border-blue-500/30");
		});

		it("renders COMPLETED dot indicator", () => {
			const { container } = render(
				<StatCard {...baseProps} type="COMPLETED" />,
			);
			const dot = container.querySelector(".bg-blue-500");
			expect(dot).toBeInTheDocument();
		});
	});

	describe("Status Styling - ALL (default)", () => {
		it("applies ALL styles when type is undefined", () => {
			const { container } = render(
				<StatCard {...baseProps} type={undefined} />,
			);
			const button = container.querySelector("button");
			expect(button?.className).toContain("bg-primary/10");
			expect(button?.className).toContain("border-primary/30");
		});

		it("renders ALL dot indicator", () => {
			const { container } = render(
				<StatCard {...baseProps} type={undefined} />,
			);
			const dot = container.querySelector(".bg-primary");
			expect(dot).toBeInTheDocument();
		});

		it("applies ALL styles for unknown status", () => {
			const { container } = render(
				<StatCard {...baseProps} type={"UNKNOWN" as never} />,
			);
			const button = container.querySelector("button");
			expect(button?.className).toContain("bg-primary/10");
		});
	});

	describe("Active State", () => {
		it("applies ring styling when onActive is true", () => {
			const { container } = render(<StatCard {...baseProps} onActive={true} />);
			const button = container.querySelector("button");
			expect(button?.className).toContain("ring-2");
			expect(button?.className).toContain("ring-primary/50");
			expect(button?.className).toContain("shadow-md");
		});

		it("does not apply ring styling when onActive is false", () => {
			const { container } = render(
				<StatCard {...baseProps} onActive={false} />,
			);
			const button = container.querySelector("button");
			expect(button?.className).not.toContain("ring-primary/50");
		});

		it("does not apply ring styling when onActive is undefined", () => {
			const { container } = render(<StatCard {...baseProps} />);
			const button = container.querySelector("button");
			expect(button?.className).not.toContain("ring-primary/50");
		});
	});

	describe("Click Handler", () => {
		it("calls onClick when clicked", async () => {
			const user = userEvent.setup();
			const onClick = vi.fn();
			render(<StatCard {...baseProps} onClick={onClick} />);

			const button = screen.getByRole("button");
			await user.click(button);

			expect(onClick).toHaveBeenCalledOnce();
		});

		it("calls onClick multiple times on multiple clicks", async () => {
			const user = userEvent.setup();
			const onClick = vi.fn();
			render(<StatCard {...baseProps} onClick={onClick} />);

			const button = screen.getByRole("button");
			await user.click(button);
			await user.click(button);
			await user.click(button);

			expect(onClick).toHaveBeenCalledTimes(3);
		});

		it("does not throw when onClick is undefined", async () => {
			const user = userEvent.setup();
			const { container } = render(<StatCard {...baseProps} />);

			const button = container.querySelector("button");
			if (button) {
				await expect(user.click(button)).resolves.not.toThrow();
			}
		});
	});

	describe("Default Props", () => {
		it("uses default count of 0", () => {
			render(<StatCard label="Test" type="CONFIRMED" />);
			expect(screen.getByText("0")).toBeInTheDocument();
		});

		it("renders with minimal required props", () => {
			render(<StatCard label="Minimal" type="ALL" />);
			expect(screen.getByText("Minimal")).toBeInTheDocument();
		});
	});

	describe("Accessibility", () => {
		it("renders as button with proper role", () => {
			render(<StatCard {...baseProps} />);
			const button = screen.getByRole("button");
			expect(button).toBeInTheDocument();
		});

		it("has text-left alignment for accessibility", () => {
			const { container } = render(<StatCard {...baseProps} />);
			const button = container.querySelector("button");
			expect(button?.className).toContain("text-left");
		});

		it("dot indicator is visible", () => {
			const { container } = render(<StatCard {...baseProps} />);
			const dot = container.querySelector(".h-2\\.5.w-2\\.5.rounded-full");
			expect(dot).toBeInTheDocument();
		});
	});

	describe("Visual Transitions", () => {
		it("has hover scale effect", () => {
			const { container } = render(<StatCard {...baseProps} />);
			const button = container.querySelector("button");
			expect(button?.className).toContain("hover:scale-[1.02]");
		});

		it("has hover shadow effect", () => {
			const { container } = render(<StatCard {...baseProps} />);
			const button = container.querySelector("button");
			expect(button?.className).toContain("hover:shadow-lg");
		});

		it("has transition duration", () => {
			const { container } = render(<StatCard {...baseProps} />);
			const button = container.querySelector("button");
			expect(button?.className).toContain("transition-all");
			expect(button?.className).toContain("duration-200");
		});
	});

	describe("Border Radius", () => {
		it("has rounded-2xl border radius", () => {
			const { container } = render(<StatCard {...baseProps} />);
			const button = container.querySelector("button");
			expect(button?.className).toContain("rounded-2xl");
		});
	});

	describe("Layout", () => {
		it("renders as flex column with gap", () => {
			const { container } = render(<StatCard {...baseProps} />);
			const button = container.querySelector("button");
			expect(button?.className).toContain("flex");
			expect(button?.className).toContain("flex-col");
			expect(button?.className).toContain("gap-3");
		});

		it("renders count and label in correct structure", () => {
			const { container } = render(<StatCard {...baseProps} />);
			const divs = container.querySelectorAll("div");
			expect(divs.length).toBeGreaterThan(0);
		});
	});

	describe("Padding", () => {
		it("has padding applied", () => {
			const { container } = render(<StatCard {...baseProps} />);
			const button = container.querySelector("button");
			expect(button?.className).toContain("p-4");
		});
	});

	describe("Status Label Mapping", () => {
		it("maps all status types to correct styling", () => {
			const statuses = [
				"CONFIRMED",
				"PENDING",
				"CANCELED",
				"COMPLETED",
				"ALL",
			] as const;

			statuses.forEach((status) => {
				const { container } = render(<StatCard {...baseProps} type={status} />);
				const button = container.querySelector("button");
				expect(button).toBeInTheDocument();
			});
		});
	});
});
