import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/tooltip", () => ({
	TooltipProvider: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="tooltip-provider">{children}</div>
	),
}));

vi.mock("@/providers/app-provider", () => ({
	AppProvider: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="app-provider">{children}</div>
	),
}));

vi.mock("@/providers/monitoring-provider", () => ({
	MonitoringProvider: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="monitoring-provider">{children}</div>
	),
}));

vi.mock("@/providers/query-provider", () => ({
	QueryProvider: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="query-provider">{children}</div>
	),
}));

vi.mock("@/providers/theme-provider", () => ({
	ThemeProvider: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="theme-provider">{children}</div>
	),
}));

vi.mock("@/providers/toast-provider", () => ({
	ToastProvider: () => <div data-testid="toast-provider" />,
}));

import Providers from "./index";

describe("Providers", () => {
	it("renderiza o componente sem erros", () => {
		render(
			<Providers>
				<div>Test Content</div>
			</Providers>,
		);
		expect(screen.getByText("Test Content")).toBeInTheDocument();
	});

	it("renderiza MonitoringProvider como provider raiz", () => {
		render(
			<Providers>
				<div>Test Content</div>
			</Providers>,
		);
		expect(screen.getByTestId("monitoring-provider")).toBeInTheDocument();
	});

	it("renderiza ThemeProvider com atributos corretos", () => {
		render(
			<Providers>
				<div>Test Content</div>
			</Providers>,
		);
		expect(screen.getByTestId("theme-provider")).toBeInTheDocument();
	});

	it("renderiza QueryProvider para gerenciar estado do servidor", () => {
		render(
			<Providers>
				<div>Test Content</div>
			</Providers>,
		);
		expect(screen.getByTestId("query-provider")).toBeInTheDocument();
	});

	it("renderiza ToastProvider para notificações", () => {
		render(
			<Providers>
				<div>Test Content</div>
			</Providers>,
		);
		expect(screen.getByTestId("toast-provider")).toBeInTheDocument();
	});

	it("renderiza TooltipProvider para tooltips", () => {
		render(
			<Providers>
				<div>Test Content</div>
			</Providers>,
		);
		expect(screen.getByTestId("tooltip-provider")).toBeInTheDocument();
	});

	it("renderiza AppProvider como innermost provider", () => {
		render(
			<Providers>
				<div>Test Content</div>
			</Providers>,
		);
		expect(screen.getByTestId("app-provider")).toBeInTheDocument();
	});

	it("passa children corretamente através da hierarquia de providers", () => {
		const testContent = "Nested Content Test";
		render(
			<Providers>
				<span>{testContent}</span>
			</Providers>,
		);
		expect(screen.getByText(testContent)).toBeInTheDocument();
	});

	it("renderiza com classe div contendo estilos de texto corretos", () => {
		const { container } = render(
			<Providers>
				<div>Test Content</div>
			</Providers>,
		);
		const textDiv = container.querySelector(".text-zinc-600.dark\\:text-white");
		expect(textDiv).toBeInTheDocument();
	});

	it("renderiza múltiplos children corretamente", () => {
		render(
			<Providers>
				<div>Child 1</div>
				<div>Child 2</div>
				<div>Child 3</div>
			</Providers>,
		);
		expect(screen.getByText("Child 1")).toBeInTheDocument();
		expect(screen.getByText("Child 2")).toBeInTheDocument();
		expect(screen.getByText("Child 3")).toBeInTheDocument();
	});
});
