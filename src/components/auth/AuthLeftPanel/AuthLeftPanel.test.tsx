import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import AuthLeftPanel from "./AuthLeftPanel";

vi.mock("@/components/logo", () => ({
	Logo: () => <div data-testid="logo" />,
}));

describe("AuthLeftPanel", () => {
	it("renders logo", () => {
		render(<AuthLeftPanel />);
		expect(screen.getByTestId("logo")).toBeInTheDocument();
	});

	it("renders tagline heading", () => {
		render(<AuthLeftPanel />);
		expect(screen.getByText(/Saúde conectada/)).toBeInTheDocument();
	});

	it("renders stats", () => {
		render(<AuthLeftPanel />);
		expect(screen.getByText("10k+")).toBeInTheDocument();
		expect(screen.getByText("Consultas")).toBeInTheDocument();
		expect(screen.getByText("98%")).toBeInTheDocument();
	});

	it("renders quote", () => {
		render(<AuthLeftPanel />);
		expect(screen.getByText(/A saúde é o maior bem/)).toBeInTheDocument();
	});
});
