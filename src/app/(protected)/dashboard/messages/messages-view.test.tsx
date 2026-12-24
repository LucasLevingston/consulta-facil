import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./use-messages-page", () => ({
	useMessagesPage: vi.fn(),
}));

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

vi.mock("@/components/messaging/chat-thread", () => ({
	ChatThread: ({
		conversation,
	}: {
		conversation: { id: string; name: string };
	}) => <div data-testid="chat-thread">Chat: {conversation.name}</div>,
}));

vi.mock("@/components/messaging/conversation-list", () => ({
	ConversationList: ({
		conversations,
		selectedId,
		onSelect,
	}: {
		conversations: Array<{ id: string; name: string }>;
		selectedId: string | null;
		onSelect: (id: string) => void;
	}) => (
		<div data-testid="conversation-list">
			{conversations.map((conv) => (
				<button
					key={conv.id}
					type="button"
					onClick={() => onSelect(conv.id)}
					data-testid={`conv-${conv.id}`}
					data-selected={selectedId === conv.id}
				>
					{conv.name}
				</button>
			))}
		</div>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		variant,
		size,
		className,
	}: {
		children: React.ReactNode;
		onClick?: () => void;
		variant?: string;
		size?: string;
		className?: string;
	}) => (
		<button
			type="button"
			onClick={onClick}
			className={className}
			data-variant={variant}
			data-size={size}
		>
			{children}
		</button>
	),
}));

import { MessagesView } from "./messages-view";
import { useMessagesPage } from "./use-messages-page";

const mockUseMessagesPage = vi.mocked(useMessagesPage);

describe("MessagesView", () => {
	const mockConversations = [
		{ id: "conv-1", name: "Dr. Silva" },
		{ id: "conv-2", name: "Maria" },
	];

	const mockSetMobileShowThread = vi.fn();
	const mockHandleSelect = vi.fn();

	beforeEach(() => {
		vi.clearAllMocks();
		mockUseMessagesPage.mockReturnValue({
			conversations: mockConversations,
			selected: null,
			selectedId: null,
			mobileShowThread: false,
			setMobileShowThread: mockSetMobileShowThread,
			handleSelect: mockHandleSelect,
		} as never);
	});

	it("renders the suspense boundary", () => {
		render(<MessagesView />);
		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("displays messages header", () => {
		render(<MessagesView />);
		expect(screen.getByText("Mensagens")).toBeInTheDocument();
	});

	it("renders conversation list", () => {
		render(<MessagesView />);
		expect(screen.getByTestId("conversation-list")).toBeInTheDocument();
	});

	it("displays all conversations", () => {
		render(<MessagesView />);

		expect(screen.getByText("Dr. Silva")).toBeInTheDocument();
		expect(screen.getByText("Maria")).toBeInTheDocument();
	});

	it("shows placeholder when no conversation is selected", () => {
		mockUseMessagesPage.mockReturnValue({
			conversations: mockConversations,
			selected: null,
			selectedId: null,
			mobileShowThread: false,
			setMobileShowThread: mockSetMobileShowThread,
			handleSelect: mockHandleSelect,
		} as never);

		render(<MessagesView />);
		expect(screen.getByText("Selecione uma conversa")).toBeInTheDocument();
	});

	it("displays chat thread when conversation is selected", () => {
		const selectedConversation = { id: "conv-1", name: "Dr. Silva" };

		mockUseMessagesPage.mockReturnValue({
			conversations: mockConversations,
			selected: selectedConversation,
			selectedId: "conv-1",
			mobileShowThread: true,
			setMobileShowThread: mockSetMobileShowThread,
			handleSelect: mockHandleSelect,
		} as never);

		render(<MessagesView />);

		expect(screen.getByTestId("chat-thread")).toBeInTheDocument();
		expect(screen.getByText("Chat: Dr. Silva")).toBeInTheDocument();
	});

	it("renders back button on mobile when thread is shown", async () => {
		const selectedConversation = { id: "conv-1", name: "Dr. Silva" };

		mockUseMessagesPage.mockReturnValue({
			conversations: mockConversations,
			selected: selectedConversation,
			selectedId: "conv-1",
			mobileShowThread: true,
			setMobileShowThread: mockSetMobileShowThread,
			handleSelect: mockHandleSelect,
		} as never);

		render(<MessagesView />);

		const backButton = screen.getByRole("button", { name: "Voltar" });
		expect(backButton).toBeInTheDocument();

		await userEvent.click(backButton);
		expect(mockSetMobileShowThread).toHaveBeenCalledWith(false);
	});

	it("handles conversation selection", async () => {
		render(<MessagesView />);

		const convoButton = screen.getByRole("button", { name: "Dr. Silva" });
		await userEvent.click(convoButton);

		expect(mockHandleSelect).toHaveBeenCalledWith("conv-1");
	});

	it("renders with flex layout container", () => {
		const { container } = render(<MessagesView />);

		const mainDiv = container.querySelector('[class*="flex h-"]');
		expect(mainDiv).toBeInTheDocument();
		expect(mainDiv).toHaveClass("overflow-hidden");
		expect(mainDiv).toHaveClass("rounded-lg");
	});

	it("displays empty conversation list when no conversations exist", () => {
		mockUseMessagesPage.mockReturnValue({
			conversations: [],
			selected: null,
			selectedId: null,
			mobileShowThread: false,
			setMobileShowThread: mockSetMobileShowThread,
			handleSelect: mockHandleSelect,
		} as never);

		render(<MessagesView />);

		expect(screen.getByTestId("conversation-list")).toBeInTheDocument();
		expect(screen.getByText("Selecione uma conversa")).toBeInTheDocument();
	});

	it("passes correct props to ConversationList", () => {
		render(<MessagesView />);

		const conversations = screen.getAllByRole("button");
		expect(conversations.length).toBeGreaterThanOrEqual(2);
	});
});
