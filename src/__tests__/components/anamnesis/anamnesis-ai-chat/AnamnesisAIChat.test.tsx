import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/anamnesis/anamnesis-ai-chat/use-anamnesis-chat", () => ({
	useAnamnesisChat: vi.fn(),
}));

import { AnamnesisAIChat } from "@/components/anamnesis/anamnesis-ai-chat/AnamnesisAIChat";
import { useAnamnesisChat } from "@/components/anamnesis/anamnesis-ai-chat/use-anamnesis-chat";

// Mock scrollIntoView
Element.prototype.scrollIntoView = vi.fn();

const mockUseAnamnesisChat = vi.mocked(useAnamnesisChat);

describe("AnamnesisAIChat", () => {
	const mockOnSave = vi.fn();
	const mockOnClose = vi.fn();

	const defaultMockReturn = {
		messages: [],
		isLoading: false,
		isSaving: false,
		sendMessage: vi.fn(),
		saveAnamnesis: vi.fn(),
	};

	it("renderiza o alerta com mensagem de segurança", () => {
		mockUseAnamnesisChat.mockReturnValue(defaultMockReturn as never);
		render(<AnamnesisAIChat onSave={mockOnSave} onClose={mockOnClose} />);
		expect(
			screen.getByText(
				/Este assistente de IA é apenas um auxiliar para coletar informações/i,
			),
		).toBeInTheDocument();
	});

	it("renderiza textarea para entrada de mensagens", () => {
		mockUseAnamnesisChat.mockReturnValue(defaultMockReturn as never);
		render(<AnamnesisAIChat onSave={mockOnSave} onClose={mockOnClose} />);
		expect(
			screen.getByPlaceholderText(/Digite sua resposta/i),
		).toBeInTheDocument();
	});

	it("renderiza botão enviar e botão cancelar", () => {
		mockUseAnamnesisChat.mockReturnValue(defaultMockReturn as never);
		render(<AnamnesisAIChat onSave={mockOnSave} onClose={mockOnClose} />);
		expect(
			screen.getByRole("button", { name: /Cancelar/i }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /Salvar na anamnese/i }),
		).toBeInTheDocument();
	});

	it("desabilita a textarea quando isLoading é true", () => {
		mockUseAnamnesisChat.mockReturnValue({
			...defaultMockReturn,
			isLoading: true,
		} as never);
		render(<AnamnesisAIChat onSave={mockOnSave} onClose={mockOnClose} />);
		expect(screen.getByPlaceholderText(/Digite sua resposta/i)).toBeDisabled();
	});

	it("desabilita o botão enviar quando isLoading é true", () => {
		mockUseAnamnesisChat.mockReturnValue({
			...defaultMockReturn,
			isLoading: true,
		} as never);
		render(<AnamnesisAIChat onSave={mockOnSave} onClose={mockOnClose} />);
		const sendButton = screen
			.getAllByRole("button")
			.find((btn) => btn.querySelector("svg"));
		expect(sendButton).toBeDisabled();
	});

	it("desabilita o botão enviar quando textarea está vazia", () => {
		mockUseAnamnesisChat.mockReturnValue(defaultMockReturn as never);
		render(<AnamnesisAIChat onSave={mockOnSave} onClose={mockOnClose} />);
		const sendButton = screen
			.getAllByRole("button")
			.find((btn) => btn.querySelector("svg"));
		expect(sendButton).toBeDisabled();
	});

	it("habilita o botão Salvar quando há 3 ou mais mensagens e não está salvando", () => {
		mockUseAnamnesisChat.mockReturnValue({
			...defaultMockReturn,
			messages: [
				{ id: "1", role: "assistant", content: "Olá" },
				{ id: "2", role: "user", content: "Oi" },
				{ id: "3", role: "assistant", content: "Tudo bem?" },
			],
		} as never);
		render(<AnamnesisAIChat onSave={mockOnSave} onClose={mockOnClose} />);
		expect(
			screen.getByRole("button", { name: /Salvar na anamnese/i }),
		).not.toBeDisabled();
	});

	it("chama onClose ao clicar em Cancelar", async () => {
		mockUseAnamnesisChat.mockReturnValue(defaultMockReturn as never);
		const user = userEvent.setup();
		render(<AnamnesisAIChat onSave={mockOnSave} onClose={mockOnClose} />);
		await user.click(screen.getByRole("button", { name: /Cancelar/i }));
		expect(mockOnClose).toHaveBeenCalled();
	});

	it("permite digitar na textarea e habilita botão enviar", async () => {
		mockUseAnamnesisChat.mockReturnValue(defaultMockReturn as never);
		const user = userEvent.setup();
		render(<AnamnesisAIChat onSave={mockOnSave} onClose={mockOnClose} />);

		const textarea = screen.getByPlaceholderText(/Digite sua resposta/i);
		await user.type(textarea, "Meu texto");

		const sendButton = screen
			.getAllByRole("button")
			.find((btn) => btn.querySelector("svg"));
		expect(sendButton).not.toBeDisabled();
	});

	it("renderiza com estado isSaving false por padrão", () => {
		mockUseAnamnesisChat.mockReturnValue(defaultMockReturn as never);
		render(<AnamnesisAIChat onSave={mockOnSave} onClose={mockOnClose} />);
		expect(
			screen.getByRole("button", { name: /Salvar na anamnese/i }),
		).toBeInTheDocument();
	});

	it("renderiza ShieldAlert com ícone de segurança", () => {
		mockUseAnamnesisChat.mockReturnValue(defaultMockReturn as never);
		const { container } = render(
			<AnamnesisAIChat onSave={mockOnSave} onClose={mockOnClose} />,
		);
		expect(container.querySelector("svg")).toBeInTheDocument();
	});

	it("renderiza campo de entrada como textarea com 2 linhas", () => {
		mockUseAnamnesisChat.mockReturnValue(defaultMockReturn as never);
		render(<AnamnesisAIChat onSave={mockOnSave} onClose={mockOnClose} />);
		const textarea = screen.getByPlaceholderText(
			/Digite sua resposta/i,
		) as HTMLTextAreaElement;
		expect(textarea.rows).toBe(2);
	});
});
