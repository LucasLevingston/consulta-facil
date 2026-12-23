import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/anamnesis/anamnesis-ai-chat", () => ({
	AnamnesisAIChat: () => <div>AnamnesisAIChat</div>,
}));

import { AnamnesisAIChatDialog } from "./AnamnesisAIChatDialog";

describe("AnamnesisAIChatDialog", () => {
	it("renders nothing when closed", () => {
		const { container } = render(
			<AnamnesisAIChatDialog
				open={false}
				onOpenChange={vi.fn()}
				onSave={vi.fn()}
			/>,
		);
		expect(
			screen.queryByText("Preencher anamnese com IA"),
		).not.toBeInTheDocument();
	});

	it("renders dialog title when open", () => {
		render(
			<AnamnesisAIChatDialog
				open={true}
				onOpenChange={vi.fn()}
				onSave={vi.fn()}
			/>,
		);
		expect(screen.getByText("Preencher anamnese com IA")).toBeInTheDocument();
	});

	it("renders AnamnesisAIChat when open", () => {
		render(
			<AnamnesisAIChatDialog
				open={true}
				onOpenChange={vi.fn()}
				onSave={vi.fn()}
			/>,
		);
		expect(screen.getByText("AnamnesisAIChat")).toBeInTheDocument();
	});

	it("renders dialog description when open", () => {
		render(
			<AnamnesisAIChatDialog
				open={true}
				onOpenChange={vi.fn()}
				onSave={vi.fn()}
			/>,
		);
		expect(screen.getByText(/Responda às perguntas/i)).toBeInTheDocument();
	});
});
