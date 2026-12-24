import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("date-fns", () => ({
	formatDistanceToNow: (_date: Date) => "2 hours ago",
}));

vi.mock("lucide-react", () => ({
	MessageCircle: () => <div data-testid="message-circle-icon" />,
}));

vi.mock("@/components/ui/avatar", () => ({
	Avatar: ({ children, className }: Record<string, unknown>) => (
		<div data-testid="avatar" className={String(className)}>
			{children}
		</div>
	),
	AvatarImage: ({ src }: Record<string, unknown>) => (
		// biome-ignore lint/performance/noImgElement: mock
		<img data-testid="avatar-image" src={String(src)} alt="avatar" />
	),
	AvatarFallback: ({ children }: Record<string, unknown>) => (
		<div data-testid="avatar-fallback">{children}</div>
	),
}));

vi.mock("@/components/ui/badge", () => ({
	Badge: ({ children, className }: Record<string, unknown>) => (
		<span data-testid="badge" className={String(className)}>
			{children}
		</span>
	),
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...args: unknown[]) => args.filter(Boolean).join(" "),
}));

import { ConversationList } from "./ConversationList";

describe("ConversationList", () => {
	const mockConversations = [
		{
			id: "1",
			otherUserName: "Dr. Silva",
			otherUserImageUrl: "https://example.com/silva.jpg",
			lastMessage: {
				content: "Como você está?",
				sentAt: new Date().toISOString(),
			},
			unreadCount: 0,
		},
		{
			id: "2",
			otherUserName: "Dra. Santos",
			otherUserImageUrl: null,
			lastMessage: {
				content: "Vamos agendar?",
				sentAt: new Date().toISOString(),
			},
			unreadCount: 2,
		},
	];

	it("renders empty state when no conversations", () => {
		render(
			<ConversationList
				conversations={[]}
				selectedId={null}
				onSelect={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("message-circle-icon")).toBeInTheDocument();
		expect(screen.getByText("Nenhuma conversa ainda.")).toBeInTheDocument();
	});

	it("renders all conversations", () => {
		render(
			<ConversationList
				conversations={mockConversations}
				selectedId={null}
				onSelect={vi.fn()}
			/>,
		);
		expect(screen.getByText("Dr. Silva")).toBeInTheDocument();
		expect(screen.getByText("Dra. Santos")).toBeInTheDocument();
	});

	it("renders conversation last messages", () => {
		render(
			<ConversationList
				conversations={mockConversations}
				selectedId={null}
				onSelect={vi.fn()}
			/>,
		);
		expect(screen.getByText("Como você está?")).toBeInTheDocument();
		expect(screen.getByText("Vamos agendar?")).toBeInTheDocument();
	});

	it("highlights selected conversation", () => {
		const { container } = render(
			<ConversationList
				conversations={mockConversations}
				selectedId="1"
				onSelect={vi.fn()}
			/>,
		);
		const buttons = container.querySelectorAll("button");
		expect(buttons[0]).toHaveClass("bg-muted");
	});

	it("calls onSelect when conversation is clicked", async () => {
		const user = userEvent.setup();
		const onSelect = vi.fn();
		render(
			<ConversationList
				conversations={mockConversations}
				selectedId={null}
				onSelect={onSelect}
			/>,
		);
		const buttons = screen.getAllByRole("button");
		await user.click(buttons[0]);
		expect(onSelect).toHaveBeenCalledWith("1");
	});

	it("renders unread badge when unreadCount > 0", () => {
		render(
			<ConversationList
				conversations={mockConversations}
				selectedId={null}
				onSelect={vi.fn()}
			/>,
		);
		const badges = screen.getAllByTestId("badge");
		expect(badges.length).toBeGreaterThan(0);
		expect(badges[0]).toHaveTextContent("2");
	});

	it("does not render unread badge when unreadCount is 0", () => {
		const conversations = [
			{
				id: "1",
				otherUserName: "Dr. Silva",
				otherUserImageUrl: null,
				lastMessage: {
					content: "Olá",
					sentAt: new Date().toISOString(),
				},
				unreadCount: 0,
			},
		];
		const { container } = render(
			<ConversationList
				conversations={conversations}
				selectedId={null}
				onSelect={vi.fn()}
			/>,
		);
		const badges = container.querySelectorAll('[data-testid="badge"]');
		expect(badges.length).toBe(0);
	});

	it("renders avatars with user initials", () => {
		render(
			<ConversationList
				conversations={mockConversations}
				selectedId={null}
				onSelect={vi.fn()}
			/>,
		);
		const fallbacks = screen.getAllByTestId("avatar-fallback");
		expect(fallbacks[0]).toHaveTextContent("D");
		expect(fallbacks[1]).toHaveTextContent("D");
	});

	it("renders time distance for messages", () => {
		render(
			<ConversationList
				conversations={mockConversations}
				selectedId={null}
				onSelect={vi.fn()}
			/>,
		);
		expect(screen.getAllByText("2 hours ago").length).toBeGreaterThan(0);
	});

	it("renders 'Iniciar conversa' when no last message", () => {
		const conversations = [
			{
				id: "1",
				otherUserName: "Dr. Silva",
				otherUserImageUrl: null,
				lastMessage: null,
				unreadCount: 0,
			},
		];
		render(
			<ConversationList
				conversations={conversations}
				selectedId={null}
				onSelect={vi.fn()}
			/>,
		);
		expect(screen.getByText("Iniciar conversa")).toBeInTheDocument();
	});
});
