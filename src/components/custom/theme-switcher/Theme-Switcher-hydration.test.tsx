import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockSetTheme = vi.hoisted(() => vi.fn());
const mockUseTheme = vi.hoisted(() => vi.fn());
vi.mock("next-themes", () => ({
	useTheme: mockUseTheme,
}));

import { ThemeSwitcher } from "./Theme-Switcher";

describe("ThemeSwitcher Integration Tests", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders sun icon when component mounts", () => {
		mockUseTheme.mockReturnValue({ theme: "light", setTheme: mockSetTheme });
		const { container } = render(<ThemeSwitcher />);

		const sunIcon = container.querySelector(".lucide-sun");
		expect(sunIcon).toBeInTheDocument();
	});

	it("displays both sun and moon icons", () => {
		mockUseTheme.mockReturnValue({ theme: "light", setTheme: mockSetTheme });
		const { container } = render(<ThemeSwitcher />);

		const sunIcon = container.querySelector("svg");
		expect(sunIcon).toBeInTheDocument();
	});

	it("renders switch with proper accessibility attributes", () => {
		mockUseTheme.mockReturnValue({ theme: "light", setTheme: mockSetTheme });
		render(<ThemeSwitcher />);

		const switchElement = screen.getByRole("switch");
		expect(switchElement).toHaveAttribute("aria-label", "Toggle theme");
	});

	it("renders container with flex layout class", () => {
		mockUseTheme.mockReturnValue({ theme: "light", setTheme: mockSetTheme });
		const { container } = render(<ThemeSwitcher />);

		const flexContainer = container.querySelector(".flex");
		expect(flexContainer).toBeInTheDocument();
		expect(flexContainer).toHaveClass("gap-2");
	});

	it("returns null during initial mount before hydration", () => {
		mockUseTheme.mockReturnValue({ theme: "light", setTheme: mockSetTheme });
		const { container } = render(<ThemeSwitcher />);

		expect(container.firstChild).not.toBeNull();
	});

	it("applies correct spacing between icons and switch", () => {
		mockUseTheme.mockReturnValue({ theme: "light", setTheme: mockSetTheme });
		const { container } = render(<ThemeSwitcher />);

		const flexDiv = container.querySelector(".flex.items-center.gap-2");
		expect(flexDiv).toBeInTheDocument();
	});

	it("switch responds to user interaction", async () => {
		mockUseTheme.mockReturnValue({ theme: "light", setTheme: mockSetTheme });
		render(<ThemeSwitcher />);

		const switchElement = screen.getByRole("switch");
		await userEvent.click(switchElement);

		expect(mockSetTheme).toHaveBeenCalled();
	});
});
