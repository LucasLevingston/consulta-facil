import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { AppointmentStatus } from "@/features/appointments";
import { StatusBadge } from "./StatusBadge";

describe("StatusBadge - Comprehensive", () => {
	describe("Rendering", () => {
		it("renders badge element", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const span = container.querySelector("span");
			expect(span).toBeInTheDocument();
		});

		it("renders with text content", () => {
			render(<StatusBadge status="CONFIRMED" />);
			expect(screen.getByText("Confirmada")).toBeInTheDocument();
		});

		it("renders badge for all status types", () => {
			const statuses: AppointmentStatus[] = [
				"CONFIRMED",
				"CHECKED_IN",
				"IN_PROGRESS",
				"PENDING",
				"CANCELED",
				"COMPLETED",
			];

			statuses.forEach((status) => {
				const { container } = render(<StatusBadge status={status} />);
				const badge = container.querySelector("span");
				expect(badge).toBeInTheDocument();
			});
		});
	});

	describe("Status Label Mapping - CONFIRMED", () => {
		it("displays CONFIRMED label", () => {
			render(<StatusBadge status="CONFIRMED" />);
			expect(screen.getByText("Confirmada")).toBeInTheDocument();
		});

		it("applies CONFIRMED color classes", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("border-emerald-500/30");
			expect(badge?.className).toContain("text-emerald-600");
		});

		it("applies CONFIRMED dark mode text color", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("dark:text-emerald-400");
		});
	});

	describe("Status Label Mapping - CHECKED_IN", () => {
		it("displays CHECKED_IN label", () => {
			render(<StatusBadge status="CHECKED_IN" />);
			expect(screen.getByText("Check-in feito")).toBeInTheDocument();
		});

		it("applies CHECKED_IN color classes", () => {
			const { container } = render(<StatusBadge status="CHECKED_IN" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("border-blue-500/30");
			expect(badge?.className).toContain("text-blue-600");
		});

		it("applies CHECKED_IN dark mode text color", () => {
			const { container } = render(<StatusBadge status="CHECKED_IN" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("dark:text-blue-400");
		});
	});

	describe("Status Label Mapping - IN_PROGRESS", () => {
		it("displays IN_PROGRESS label", () => {
			render(<StatusBadge status="IN_PROGRESS" />);
			expect(screen.getByText("Em atendimento")).toBeInTheDocument();
		});

		it("applies IN_PROGRESS color classes", () => {
			const { container } = render(<StatusBadge status="IN_PROGRESS" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("border-purple-500/30");
			expect(badge?.className).toContain("text-purple-600");
		});

		it("applies IN_PROGRESS dark mode text color", () => {
			const { container } = render(<StatusBadge status="IN_PROGRESS" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("dark:text-purple-400");
		});
	});

	describe("Status Label Mapping - PENDING", () => {
		it("displays PENDING label", () => {
			render(<StatusBadge status="PENDING" />);
			expect(screen.getByText("Pendente")).toBeInTheDocument();
		});

		it("applies PENDING color classes", () => {
			const { container } = render(<StatusBadge status="PENDING" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("border-amber-500/30");
			expect(badge?.className).toContain("text-amber-600");
		});

		it("applies PENDING dark mode text color", () => {
			const { container } = render(<StatusBadge status="PENDING" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("dark:text-amber-400");
		});
	});

	describe("Status Label Mapping - CANCELED", () => {
		it("displays CANCELED label", () => {
			render(<StatusBadge status="CANCELED" />);
			expect(screen.getByText("Cancelada")).toBeInTheDocument();
		});

		it("applies CANCELED color classes", () => {
			const { container } = render(<StatusBadge status="CANCELED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("border-red-500/30");
			expect(badge?.className).toContain("text-red-600");
		});

		it("applies CANCELED dark mode text color", () => {
			const { container } = render(<StatusBadge status="CANCELED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("dark:text-red-400");
		});
	});

	describe("Status Label Mapping - COMPLETED", () => {
		it("displays COMPLETED label", () => {
			render(<StatusBadge status="COMPLETED" />);
			expect(screen.getByText("Concluída")).toBeInTheDocument();
		});

		it("applies COMPLETED color classes", () => {
			const { container } = render(<StatusBadge status="COMPLETED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("border-blue-500/30");
			expect(badge?.className).toContain("text-blue-600");
		});

		it("applies COMPLETED dark mode text color", () => {
			const { container } = render(<StatusBadge status="COMPLETED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("dark:text-blue-400");
		});
	});

	describe("Fallback Behavior", () => {
		it("uses PENDING as default for unknown status", () => {
			const { container } = render(
				<StatusBadge status={"UNKNOWN" as unknown as AppointmentStatus} />,
			);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("border-amber-500/30");
		});

		it("displays Pendente for unknown status", () => {
			render(
				<StatusBadge status={"UNKNOWN" as unknown as AppointmentStatus} />,
			);
			expect(screen.getByText("Pendente")).toBeInTheDocument();
		});
	});

	describe("Dot Indicator", () => {
		it("renders dot indicator", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const dot = container.querySelector(".h-1\\.5.w-1\\.5.rounded-full");
			expect(dot).toBeInTheDocument();
		});

		it("dot uses bg-current for color inheritance", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const dot = container.querySelector(".bg-current");
			expect(dot).toBeInTheDocument();
		});

		it("dot is rounded full", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const dot = container.querySelector(".rounded-full");
			expect(dot).toBeInTheDocument();
		});

		it("dot has correct dimensions", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const dot = container.querySelector(".h-1\\.5");
			expect(dot).toBeInTheDocument();
			expect(dot?.className).toContain("w-1.5");
		});

		it("dot inherits parent text color", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const dot = container.querySelector(".bg-current");
			expect(dot?.className).toContain("bg-current");
		});
	});

	describe("Badge Styling - Base Classes", () => {
		it("applies inline-flex display", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("inline-flex");
		});

		it("applies items-center alignment", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("items-center");
		});

		it("applies gap-1.5 spacing", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("gap-1.5");
		});

		it("applies rounded-full border radius", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("rounded-full");
		});

		it("applies border styling", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("border");
		});

		it("applies horizontal padding", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("px-2.5");
		});

		it("applies vertical padding", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("py-1");
		});

		it("applies text-xs font size", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("text-xs");
		});

		it("applies font-medium weight", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("font-medium");
		});
	});

	describe("Badge Structure", () => {
		it("renders dot indicator span", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const dot = container.querySelector(".rounded-full");
			expect(dot).toBeInTheDocument();
		});

		it("dot indicator has bg-current class", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const dot = container.querySelector(".bg-current.rounded-full");
			expect(dot).toBeInTheDocument();
		});

		it("badge contains text label", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.textContent).toContain("Confirmada");
		});
	});

	describe("All Status Types Coverage", () => {
		it("CONFIRMED has green styling", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("emerald");
		});

		it("CHECKED_IN has blue styling", () => {
			const { container } = render(<StatusBadge status="CHECKED_IN" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("blue");
		});

		it("IN_PROGRESS has purple styling", () => {
			const { container } = render(<StatusBadge status="IN_PROGRESS" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("purple");
		});

		it("PENDING has amber styling", () => {
			const { container } = render(<StatusBadge status="PENDING" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("amber");
		});

		it("CANCELED has red styling", () => {
			const { container } = render(<StatusBadge status="CANCELED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("red");
		});

		it("COMPLETED has blue styling", () => {
			const { container } = render(<StatusBadge status="COMPLETED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("blue");
		});
	});

	describe("Dark Mode Support", () => {
		it("includes dark mode text color for CONFIRMED", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("dark:text-emerald-400");
		});

		it("includes dark mode text color for PENDING", () => {
			const { container } = render(<StatusBadge status="PENDING" />);
			const badge = container.querySelector("span");
			expect(badge?.className).toContain("dark:text-amber-400");
		});

		it("all statuses include dark mode variant", () => {
			const statuses: AppointmentStatus[] = [
				"CONFIRMED",
				"CHECKED_IN",
				"IN_PROGRESS",
				"PENDING",
				"CANCELED",
				"COMPLETED",
			];

			statuses.forEach((status) => {
				const { container } = render(<StatusBadge status={status} />);
				const badge = container.querySelector("span");
				expect(badge?.className).toContain("dark:");
			});
		});
	});

	describe("Color Consistency", () => {
		it("border opacity is consistent", () => {
			const statuses: AppointmentStatus[] = [
				"CONFIRMED",
				"CHECKED_IN",
				"IN_PROGRESS",
				"PENDING",
				"CANCELED",
				"COMPLETED",
			];

			statuses.forEach((status) => {
				const { container } = render(<StatusBadge status={status} />);
				const badge = container.querySelector("span");
				expect(badge?.className).toMatch(/border-\w+-500\/30/);
			});
		});

		it("text opacity is consistent", () => {
			const statuses: AppointmentStatus[] = [
				"CONFIRMED",
				"CHECKED_IN",
				"IN_PROGRESS",
				"PENDING",
				"CANCELED",
				"COMPLETED",
			];

			statuses.forEach((status) => {
				const { container } = render(<StatusBadge status={status} />);
				const badge = container.querySelector("span");
				expect(badge?.className).toMatch(/text-\w+-600/);
			});
		});
	});

	describe("Portuguese Localization", () => {
		it("all labels are in Portuguese", () => {
			const labels = {
				CONFIRMED: "Confirmada",
				CHECKED_IN: "Check-in feito",
				IN_PROGRESS: "Em atendimento",
				PENDING: "Pendente",
				CANCELED: "Cancelada",
				COMPLETED: "Concluída",
			} as Record<AppointmentStatus, string>;

			Object.entries(labels).forEach(([status, label]) => {
				const { unmount } = render(
					<StatusBadge status={status as AppointmentStatus} />,
				);
				expect(screen.getByText(label)).toBeInTheDocument();
				unmount();
			});
		});
	});

	describe("Accessibility", () => {
		it("renders semantic span element", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.tagName).toBe("SPAN");
		});

		it("content is readable by screen readers", () => {
			const { container } = render(<StatusBadge status="CONFIRMED" />);
			const badge = container.querySelector("span");
			expect(badge?.textContent).toContain("Confirmada");
		});
	});
});
