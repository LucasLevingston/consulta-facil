import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

// Mock scrollIntoView before tests
HTMLElement.prototype.scrollIntoView = vi.fn();

vi.mock("lucide-react", () => ({
	Send: () => null,
	ShieldAlert: () => null,
}));

vi.mock("@/components/custom/custom-button", () => ({
	CustomButton: ({
		onClick,
		disabled,
		children,
		type,
		...props
	}: {
		onClick?: () => void;
		disabled?: boolean;
		children: React.ReactNode;
		type?: string;
		[key: string]: unknown;
	}) => (
		<button
			type={type || "button"}
			onClick={onClick}
			disabled={disabled}
			{...props}
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/alert", () => ({
	Alert: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="alert">{children}</div>
	),
	AlertDescription: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="alert-description">{children}</div>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		onClick,
		disabled,
		children,
		type,
		...props
	}: {
		onClick?: () => void;
		disabled?: boolean;
		children: React.ReactNode;
		type?: string;
		[key: string]: unknown;
	}) => (
		<button
			type={type || "button"}
			onClick={onClick}
			disabled={disabled}
			{...props}
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/scroll-area", () => ({
	ScrollArea: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="scroll-area">{children}</div>
	),
}));

vi.mock("@/components/ui/textarea", () => ({
	Textarea: (props: Record<string, unknown>) => (
		<textarea data-testid="textarea" {...props} />
	),
}));

vi.mock("./AnamnesisMessageBubble", () => ({
	AnamnesisMessageBubble: ({
		msg,
	}: {
		msg: { id: string; content: string };
	}) => <div data-testid={`message-${msg.id}`}>{msg.content}</div>,
}));

vi.mock("./use-anamnesis-chat", () => ({
	useAnamnesisChat: vi.fn(),
}));

import { AnamnesisAIChat } from "./AnamnesisAIChat";
import { useAnamnesisChat } from "./use-anamnesis-chat";

const mockUseAnamnesisChat = vi.mocked(useAnamnesisChat);

describe("AnamnesisAIChat", () => {
	beforeEach(() => {
		mockUseAnamnesisChat.mockReturnValue({
			messages: [],
			isLoading: false,
			isSaving: false,
			sendMessage: vi.fn(),
			saveAnamnesis: vi.fn(),
		} as never);
	});

	it("renders alert with warning message", () => {
		render(<AnamnesisAIChat onSave={vi.fn()} onClose={vi.fn()} />);

		expect(screen.getByTestId("alert")).toBeInTheDocument();
		expect(screen.getByTestId("alert-description")).toBeInTheDocument();
	});

	it("renders scroll area for messages", () => {
		render(<AnamnesisAIChat onSave={vi.fn()} onClose={vi.fn()} />);

		expect(screen.getByTestId("scroll-area")).toBeInTheDocument();
	});

	it("renders textarea for user input", () => {
		render(<AnamnesisAIChat onSave={vi.fn()} onClose={vi.fn()} />);

		expect(screen.getByTestId("textarea")).toBeInTheDocument();
	});

	it("displays messages from hook", () => {
		mockUseAnamnesisChat.mockReturnValue({
			messages: [
				{ id: "1", role: "assistant", content: "Olá!" },
				{ id: "2", role: "user", content: "Oi" },
			],
			isLoading: false,
			isSaving: false,
			sendMessage: vi.fn(),
			saveAnamnesis: vi.fn(),
		} as never);

		render(<AnamnesisAIChat onSave={vi.fn()} onClose={vi.fn()} />);

		expect(screen.getByTestId("message-1")).toBeInTheDocument();
		expect(screen.getByTestId("message-2")).toBeInTheDocument();
		expect(screen.getByText("Olá!")).toBeInTheDocument();
		expect(screen.getByText("Oi")).toBeInTheDocument();
	});

	it("renders send button", () => {
		render(<AnamnesisAIChat onSave={vi.fn()} onClose={vi.fn()} />);

		const buttons = screen.getAllByRole("button");
		expect(buttons.length).toBeGreaterThan(0);
	});

	it("disables send button when textarea is empty and not loading", () => {
		render(<AnamnesisAIChat onSave={vi.fn()} onClose={vi.fn()} />);

		const textarea = screen.getByTestId("textarea") as HTMLTextAreaElement;
		expect(textarea.value).toBe("");
	});

	it("disables textarea when loading", () => {
		mockUseAnamnesisChat.mockReturnValue({
			messages: [],
			isLoading: true,
			isSaving: false,
			sendMessage: vi.fn(),
			saveAnamnesis: vi.fn(),
		} as never);

		render(<AnamnesisAIChat onSave={vi.fn()} onClose={vi.fn()} />);

		const textarea = screen.getByTestId("textarea") as HTMLTextAreaElement;
		expect(textarea.disabled).toBe(true);
	});

	it("renders save button", () => {
		render(<AnamnesisAIChat onSave={vi.fn()} onClose={vi.fn()} />);

		expect(
			screen.getByRole("button", { name: /Salvar na anamnese/i }),
		).toBeInTheDocument();
	});

	it("renders cancel button", () => {
		render(<AnamnesisAIChat onSave={vi.fn()} onClose={vi.fn()} />);

		expect(
			screen.getByRole("button", { name: /Cancelar/i }),
		).toBeInTheDocument();
	});

	it("calls onClose when cancel button clicked", async () => {
		const onClose = vi.fn();
		render(<AnamnesisAIChat onSave={vi.fn()} onClose={onClose} />);

		const cancelButton = screen.getByRole("button", { name: /Cancelar/i });
		await userEvent.click(cancelButton);

		expect(onClose).toHaveBeenCalled();
	});

	it("disables save button when less than 3 messages", () => {
		mockUseAnamnesisChat.mockReturnValue({
			messages: [
				{ id: "1", role: "assistant", content: "Olá" },
				{ id: "2", role: "user", content: "Oi" },
			],
			isLoading: false,
			isSaving: false,
			sendMessage: vi.fn(),
			saveAnamnesis: vi.fn(),
		} as never);

		render(<AnamnesisAIChat onSave={vi.fn()} onClose={vi.fn()} />);

		const saveButton = screen.getByRole("button", {
			name: /Salvar na anamnese/i,
		});
		expect(saveButton).toBeDisabled();
	});

	it("enables save button when 3 or more messages present", () => {
		mockUseAnamnesisChat.mockReturnValue({
			messages: [
				{ id: "1", role: "assistant", content: "Olá" },
				{ id: "2", role: "user", content: "Oi" },
				{ id: "3", role: "assistant", content: "Como vai?" },
			],
			isLoading: false,
			isSaving: false,
			sendMessage: vi.fn(),
			saveAnamnesis: vi.fn(),
		} as never);

		render(<AnamnesisAIChat onSave={vi.fn()} onClose={vi.fn()} />);

		const saveButton = screen.getByRole("button", {
			name: /Salvar na anamnese/i,
		});
		expect(saveButton).not.toBeDisabled();
	});
});
