import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeForm } from "./theme-form";

vi.mock("next-themes", () => ({
	useTheme: vi.fn(() => ({
		theme: "light",
		setTheme: vi.fn(),
	})),
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("react-hook-form", async () => {
	const actual = await vi.importActual("react-hook-form");
	return actual;
});

describe("ThemeForm", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders form with theme selection", () => {
		const { container } = render(<ThemeForm />);
		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
	});

	it("displays light and dark theme options", () => {
		render(<ThemeForm />);
		expect(screen.getByText(/Light/i)).toBeInTheDocument();
		expect(screen.getByText(/Dark/i)).toBeInTheDocument();
	});

	it("renders save changes button", () => {
		render(<ThemeForm />);
		const submitButton = screen.getByRole("button", {
			name: /Salvar alterações/i,
		});
		expect(submitButton).toBeInTheDocument();
	});

	it("displays theme preview elements", () => {
		const { container } = render(<ThemeForm />);
		const previewDivs = container.querySelectorAll("div");
		expect(previewDivs.length).toBeGreaterThan(0);
	});

	it("renders without crashing", () => {
		const { container } = render(<ThemeForm />);
		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
	});

	it("displays theme option labels", () => {
		render(<ThemeForm />);
		const labels = screen.getAllByText(/Light|Dark/);
		expect(labels.length).toBeGreaterThan(0);
	});

	it("renders button in correct state initially", () => {
		render(<ThemeForm />);
		const submitButton = screen.getByRole("button", {
			name: /Salvar alterações/i,
		});
		expect(submitButton).not.toBeDisabled();
	});
});
