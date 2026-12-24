import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ServicesView } from "./services-view";

vi.mock("@/components/auth/hooks", () => ({
	usePermission: vi.fn(() => ({
		can: vi.fn((permission: string) => permission === "services:manage"),
	})),
}));

vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description, icon }: never) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			<div>{icon}</div>
		</div>
	),
}));

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

vi.mock("@/components/services/services-content", () => ({
	ServicesContent: () => (
		<div data-testid="services-content">Services Content</div>
	),
}));

describe("ServicesView", () => {
	it("renders page header with correct title", () => {
		render(<ServicesView />);
		expect(
			screen.getByRole("heading", { name: /Meus Serviços/i }),
		).toBeInTheDocument();
	});

	it("displays services content when user has permission", () => {
		render(<ServicesView />);
		expect(screen.getByTestId("services-content")).toBeInTheDocument();
	});

	it("renders suspense boundary", () => {
		render(<ServicesView />);
		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("displays description text", () => {
		render(<ServicesView />);
		expect(
			screen.getByText(/Cadastre procedimentos com preço e duração/i),
		).toBeInTheDocument();
	});

	it("renders without errors", () => {
		expect(() => {
			render(<ServicesView />);
		}).not.toThrow();
	});
});
