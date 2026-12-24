import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		disabled,
		type,
		variant,
		size,
		...props
	}: Record<string, unknown>) => (
		<button
			onClick={onClick as () => void}
			disabled={Boolean(disabled)}
			type={String(type) as "button" | "submit" | "reset"}
			data-variant={variant}
			data-size={size}
			{...props}
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: Record<string, unknown>) => (
		<div data-testid="card">{children}</div>
	),
	CardContent: ({ children }: Record<string, unknown>) => (
		<div data-testid="card-content">{children}</div>
	),
	CardHeader: ({ children }: Record<string, unknown>) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: Record<string, unknown>) => (
		<h2 data-testid="card-title">{children}</h2>
	),
}));

vi.mock("@/components/ui/separator", () => ({
	Separator: () => <div data-testid="separator" />,
}));

vi.mock("lucide-react", () => ({
	RefreshCw: ({ className }: Record<string, unknown>) => (
		<div data-testid="refresh-icon" className={String(className)} />
	),
	User: () => <div data-testid="user-icon" />,
}));

vi.mock("./QueueCard", () => ({
	QueueCard: ({ appointment }: Record<string, unknown>) => (
		<div data-testid={`queue-card-${(appointment as { id: string }).id}`}>
			Card for {(appointment as { id: string }).id}
		</div>
	),
}));

vi.mock("./use-queue", () => ({
	useQueue: vi.fn(),
}));

import { QueuePanel } from "./QueuePanel";
import { useQueue } from "./use-queue";

const mockUseQueue = vi.mocked(useQueue);

describe("QueuePanel", () => {
	it("renders card structure", () => {
		mockUseQueue.mockReturnValue({
			data: [],
			isLoading: false,
			isError: false,
			refetch: vi.fn(),
			isFetching: false,
		} as never);

		render(<QueuePanel />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});

	it("displays empty queue message when no appointments", () => {
		mockUseQueue.mockReturnValue({
			data: [],
			isLoading: false,
			isError: false,
			refetch: vi.fn(),
			isFetching: false,
		} as never);

		render(<QueuePanel />);
		expect(screen.getByText("Nenhum paciente na fila.")).toBeInTheDocument();
	});

	it("displays loading message when data is loading", () => {
		mockUseQueue.mockReturnValue({
			data: [],
			isLoading: true,
			isError: false,
			refetch: vi.fn(),
			isFetching: false,
		} as never);

		render(<QueuePanel />);
		expect(screen.getByText("Carregando...")).toBeInTheDocument();
	});

	it("displays error message on error", () => {
		mockUseQueue.mockReturnValue({
			data: [],
			isLoading: false,
			isError: true,
			refetch: vi.fn(),
			isFetching: false,
		} as never);

		render(<QueuePanel />);
		expect(
			screen.getByText("Erro ao carregar a fila. Tente atualizar."),
		).toBeInTheDocument();
	});

	it("displays checked in count in title", () => {
		mockUseQueue.mockReturnValue({
			data: [
				{ id: "1", status: "CHECKED_IN" },
				{ id: "2", status: "IN_PROGRESS" },
			],
			isLoading: false,
			isError: false,
			refetch: vi.fn(),
			isFetching: false,
		} as never);

		render(<QueuePanel />);
		expect(screen.getByText(/Fila de espera \(1\)/)).toBeInTheDocument();
	});

	it("renders refresh button", () => {
		mockUseQueue.mockReturnValue({
			data: [],
			isLoading: false,
			isError: false,
			refetch: vi.fn(),
			isFetching: false,
		} as never);

		render(<QueuePanel />);
		const buttons = screen.getAllByRole("button");
		expect(buttons.length).toBeGreaterThan(0);
	});

	it("calls refetch when refresh button is clicked", async () => {
		const refetchMock = vi.fn();
		mockUseQueue.mockReturnValue({
			data: [],
			isLoading: false,
			isError: false,
			refetch: refetchMock,
			isFetching: false,
		} as never);

		const user = userEvent.setup();
		render(<QueuePanel />);
		const buttons = screen.getAllByRole("button");
		await user.click(buttons[0]);
		expect(refetchMock).toHaveBeenCalled();
	});

	it("disables refresh button when fetching", () => {
		mockUseQueue.mockReturnValue({
			data: [],
			isLoading: false,
			isError: false,
			refetch: vi.fn(),
			isFetching: true,
		} as never);

		render(<QueuePanel />);
		const buttons = screen.getAllByRole("button");
		expect(buttons[0]).toBeDisabled();
	});

	it("renders both in progress and waiting sections when both have items", () => {
		mockUseQueue.mockReturnValue({
			data: [
				{ id: "1", status: "CHECKED_IN" },
				{ id: "2", status: "IN_PROGRESS" },
			],
			isLoading: false,
			isError: false,
			refetch: vi.fn(),
			isFetching: false,
		} as never);

		render(<QueuePanel />);
		expect(screen.getByText("Em atendimento")).toBeInTheDocument();
		expect(screen.getByText("Aguardando")).toBeInTheDocument();
	});

	it("displays separator when both sections have items", () => {
		mockUseQueue.mockReturnValue({
			data: [
				{ id: "1", status: "CHECKED_IN" },
				{ id: "2", status: "IN_PROGRESS" },
			],
			isLoading: false,
			isError: false,
			refetch: vi.fn(),
			isFetching: false,
		} as never);

		render(<QueuePanel />);
		expect(screen.getByTestId("separator")).toBeInTheDocument();
	});
});
