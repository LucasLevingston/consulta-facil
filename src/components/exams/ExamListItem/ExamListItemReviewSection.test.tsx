import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ExamListItemReviewSection } from "./ExamListItemReviewSection";

describe("ExamListItemReviewSection", () => {
	const defaultProps = {
		isProfessional: true,
		examStatus: "UPLOADED" as const,
		showReviewForm: false,
		setShowReviewForm: vi.fn(),
		reviewNotes: "",
		setReviewNotes: vi.fn(),
		reviewing: false,
		onReview: vi.fn(),
	};

	it("renderiza botão para adicionar observações quando profissional, status UPLOADED e form não visível", () => {
		render(<ExamListItemReviewSection {...defaultProps} />);

		expect(screen.getByText("Adicionar observações")).toBeInTheDocument();
	});

	it("não renderiza botão quando status não é UPLOADED", () => {
		render(
			<ExamListItemReviewSection {...defaultProps} examStatus="PENDING" />,
		);

		expect(screen.queryByText("Adicionar observações")).not.toBeInTheDocument();
	});

	it("não renderiza botão quando não é profissional", () => {
		render(
			<ExamListItemReviewSection {...defaultProps} isProfessional={false} />,
		);

		expect(screen.queryByText("Adicionar observações")).not.toBeInTheDocument();
	});

	it("não renderiza botão quando form já está visível", () => {
		render(
			<ExamListItemReviewSection {...defaultProps} showReviewForm={true} />,
		);

		expect(screen.queryByText("Adicionar observações")).not.toBeInTheDocument();
	});

	it("chama setShowReviewForm quando botão é clicado", async () => {
		const setShowReviewForm = vi.fn();
		const user = userEvent.setup();

		render(
			<ExamListItemReviewSection
				{...defaultProps}
				setShowReviewForm={setShowReviewForm}
			/>,
		);

		await user.click(screen.getByText("Adicionar observações"));

		expect(setShowReviewForm).toHaveBeenCalledWith(true);
	});

	it("renderiza textarea quando showReviewForm é true", () => {
		render(
			<ExamListItemReviewSection {...defaultProps} showReviewForm={true} />,
		);

		expect(
			screen.getByPlaceholderText(
				"Descreva suas observações sobre o resultado...",
			),
		).toBeInTheDocument();
	});

	it("renderiza textarea com valor correto", () => {
		render(
			<ExamListItemReviewSection
				{...defaultProps}
				showReviewForm={true}
				reviewNotes="Teste de observação"
			/>,
		);

		const textareaElement = screen.getByDisplayValue("Teste de observação");
		expect(textareaElement).toBeInTheDocument();
	});

	it("renderiza botão Salvar quando form visível", () => {
		render(
			<ExamListItemReviewSection {...defaultProps} showReviewForm={true} />,
		);

		expect(screen.getByRole("button", { name: /Salvar/i })).toBeInTheDocument();
	});

	it("renderiza botão Cancelar quando form visível", () => {
		render(
			<ExamListItemReviewSection {...defaultProps} showReviewForm={true} />,
		);

		expect(
			screen.getByRole("button", { name: /Cancelar/i }),
		).toBeInTheDocument();
	});

	it("chama onReview quando botão Salvar é clicado", async () => {
		const onReview = vi.fn();
		const user = userEvent.setup();

		render(
			<ExamListItemReviewSection
				{...defaultProps}
				showReviewForm={true}
				onReview={onReview}
			/>,
		);

		await user.click(screen.getByRole("button", { name: /Salvar/i }));

		expect(onReview).toHaveBeenCalled();
	});

	it("chama setShowReviewForm(false) quando botão Cancelar é clicado", async () => {
		const setShowReviewForm = vi.fn();
		const user = userEvent.setup();

		render(
			<ExamListItemReviewSection
				{...defaultProps}
				showReviewForm={true}
				setShowReviewForm={setShowReviewForm}
			/>,
		);

		await user.click(screen.getByRole("button", { name: /Cancelar/i }));

		expect(setShowReviewForm).toHaveBeenCalledWith(false);
	});

	it("desabilita botão Salvar quando reviewing é true", () => {
		render(
			<ExamListItemReviewSection
				{...defaultProps}
				showReviewForm={true}
				reviewing={true}
			/>,
		);

		expect(screen.getByRole("button", { name: /Salvando/i })).toBeDisabled();
	});

	it("renderiza 'Salvando...' quando reviewing é true", () => {
		render(
			<ExamListItemReviewSection
				{...defaultProps}
				showReviewForm={true}
				reviewing={true}
			/>,
		);

		expect(screen.getByText("Salvando...")).toBeInTheDocument();
	});

	it("renderiza 'Salvar' quando reviewing é false", () => {
		render(
			<ExamListItemReviewSection
				{...defaultProps}
				showReviewForm={true}
				reviewing={false}
			/>,
		);

		expect(screen.getByRole("button", { name: "Salvar" })).toBeInTheDocument();
	});

	it("renderiza textarea com 3 linhas por padrão", () => {
		render(
			<ExamListItemReviewSection {...defaultProps} showReviewForm={true} />,
		);

		const textarea = screen.getByPlaceholderText(
			"Descreva suas observações sobre o resultado...",
		);
		expect(textarea).toHaveAttribute("rows", "3");
	});

	it("renderiza form sem botão quando showReviewForm é false", () => {
		render(
			<ExamListItemReviewSection {...defaultProps} showReviewForm={false} />,
		);

		expect(
			screen.queryByPlaceholderText(
				"Descreva suas observações sobre o resultado...",
			),
		).not.toBeInTheDocument();
	});

	it("renderiza ícone FileText no botão adicionar observações", () => {
		render(<ExamListItemReviewSection {...defaultProps} />);

		const button = screen.getByText("Adicionar observações");
		expect(button.querySelector("svg")).toBeInTheDocument();
	});
});
