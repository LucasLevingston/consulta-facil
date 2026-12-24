import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/monitoring/faro", () => ({
	initFaro: vi.fn(),
}));

import { initFaro } from "@/lib/monitoring/faro";
import { MonitoringProvider } from "./monitoring-provider";

const mockInitFaro = vi.mocked(initFaro);

describe("MonitoringProvider", () => {
	it("renders children without errors", () => {
		render(
			<MonitoringProvider>
				<div data-testid="test-child">Child Content</div>
			</MonitoringProvider>,
		);

		expect(screen.getByTestId("test-child")).toBeInTheDocument();
	});

	it("calls initFaro on mount", () => {
		render(
			<MonitoringProvider>
				<div>Content</div>
			</MonitoringProvider>,
		);

		expect(mockInitFaro).toHaveBeenCalled();
	});

	it("renders text content from children", () => {
		render(
			<MonitoringProvider>
				<span>Monitoring Test</span>
			</MonitoringProvider>,
		);

		expect(screen.getByText("Monitoring Test")).toBeInTheDocument();
	});

	it("renders multiple children correctly", () => {
		render(
			<MonitoringProvider>
				<div data-testid="first">First</div>
				<div data-testid="second">Second</div>
			</MonitoringProvider>,
		);

		expect(screen.getByTestId("first")).toBeInTheDocument();
		expect(screen.getByTestId("second")).toBeInTheDocument();
	});

	it("passes children through provider correctly", () => {
		const { container } = render(
			<MonitoringProvider>
				<button type="button">Test Button</button>
			</MonitoringProvider>,
		);

		expect(container.querySelector("button")).toBeInTheDocument();
		expect(screen.getByText("Test Button")).toBeInTheDocument();
	});

	it("renders nested components", () => {
		render(
			<MonitoringProvider>
				<div>
					<span data-testid="nested">Nested Element</span>
				</div>
			</MonitoringProvider>,
		);

		expect(screen.getByTestId("nested")).toBeInTheDocument();
	});
});
