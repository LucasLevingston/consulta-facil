import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Bot: () => <div data-testid="bot-icon" />,
	User: () => <div data-testid="user-icon" />,
}));

import { AnamnesisMessageBubble } from "./AnamnesisMessageBubble";

describe("AnamnesisMessageBubble", () => {
	it("renders assistant message with bot icon", () => {
		const msg = { id: "1", role: "assistant" as const, content: "Hello user" };
		render(
			<AnamnesisMessageBubble msg={msg} isLoading={false} isLast={false} />,
		);

		expect(screen.getByTestId("bot-icon")).toBeInTheDocument();
		expect(screen.getByText("Hello user")).toBeInTheDocument();
	});

	it("renders user message with user icon", () => {
		const msg = { id: "2", role: "user" as const, content: "Hi assistant" };
		render(
			<AnamnesisMessageBubble msg={msg} isLoading={false} isLast={false} />,
		);

		expect(screen.getByTestId("user-icon")).toBeInTheDocument();
		expect(screen.getByText("Hi assistant")).toBeInTheDocument();
	});

	it("displays loading indicator for empty last assistant message when loading", () => {
		const msg = { id: "3", role: "assistant" as const, content: "" };
		render(<AnamnesisMessageBubble msg={msg} isLoading={true} isLast={true} />);

		expect(screen.getByText("...")).toBeInTheDocument();
	});

	it("does not display loading indicator when isLast is false", () => {
		const msg = { id: "4", role: "assistant" as const, content: "" };
		const { container } = render(
			<AnamnesisMessageBubble msg={msg} isLoading={true} isLast={false} />,
		);

		expect(container.textContent).not.toContain("...");
	});

	it("renders message with multiline content preserving whitespace", () => {
		const msg = {
			id: "5",
			role: "assistant" as const,
			content: "Line 1\nLine 2\nLine 3",
		};
		render(
			<AnamnesisMessageBubble msg={msg} isLoading={false} isLast={false} />,
		);

		expect(screen.getByText(/Line 1/)).toBeInTheDocument();
		expect(screen.getByText(/Line 2/)).toBeInTheDocument();
		expect(screen.getByText(/Line 3/)).toBeInTheDocument();
	});
});
