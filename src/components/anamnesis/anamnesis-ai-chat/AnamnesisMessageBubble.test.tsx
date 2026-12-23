import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AnamnesisMessageBubble } from "./AnamnesisMessageBubble";

const userMsg = { id: "1", role: "user" as const, content: "Olá" };
const assistantMsg = {
	id: "2",
	role: "assistant" as const,
	content: "Resposta",
};

describe("AnamnesisMessageBubble", () => {
	it("renders message content", () => {
		render(
			<AnamnesisMessageBubble msg={userMsg} isLoading={false} isLast={false} />,
		);
		expect(screen.getByText("Olá")).toBeInTheDocument();
	});

	it("renders assistant content", () => {
		render(
			<AnamnesisMessageBubble
				msg={assistantMsg}
				isLoading={false}
				isLast={false}
			/>,
		);
		expect(screen.getByText("Resposta")).toBeInTheDocument();
	});

	it("shows loading indicator for last empty assistant message while loading", () => {
		const loadingMsg = { id: "3", role: "assistant" as const, content: "" };
		render(
			<AnamnesisMessageBubble
				msg={loadingMsg}
				isLoading={true}
				isLast={true}
			/>,
		);
		expect(screen.getByText("...")).toBeInTheDocument();
	});

	it("does not show loading indicator when not last message", () => {
		const loadingMsg = { id: "3", role: "assistant" as const, content: "" };
		render(
			<AnamnesisMessageBubble
				msg={loadingMsg}
				isLoading={true}
				isLast={false}
			/>,
		);
		expect(screen.queryByText("...")).not.toBeInTheDocument();
	});

	it("does not show loading indicator for user messages", () => {
		const emptyUserMsg = { id: "4", role: "user" as const, content: "" };
		render(
			<AnamnesisMessageBubble
				msg={emptyUserMsg}
				isLoading={true}
				isLast={true}
			/>,
		);
		expect(screen.queryByText("...")).not.toBeInTheDocument();
	});
});
