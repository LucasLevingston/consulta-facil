import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		disabled,
		variant,
		size,
		className,
	}: {
		children: React.ReactNode;
		onClick?: () => void;
		disabled?: boolean;
		variant?: string;
		size?: string;
		className?: string;
	}) => (
		<button
			type="button"
			onClick={onClick}
			disabled={disabled}
			data-variant={variant}
			data-size={size}
			className={className}
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/textarea", () => ({
	Textarea: ({
		value,
		onChange,
		placeholder,
		rows,
		className,
	}: {
		value: string;
		onChange: (e: { target: { value: string } }) => void;
		placeholder: string;
		rows: number;
		className?: string;
	}) => (
		<textarea
			value={value}
			onChange={onChange}
			placeholder={placeholder}
			rows={rows}
			className={className}
			data-testid="textarea"
		/>
	),
}));

import { ExamListItemReviewSection } from "./ExamListItemReviewSection";

describe("ExamListItemReviewSection", () => {
	it("renderiza botão para adicionar observações quando isProfessional, examStatus UPLOADED, e showReviewForm false", () => {
		render(
			<ExamListItemReviewSection
				isProfessional={true}
				examStatus="UPLOADED"
				showReviewForm={false}
				setShowReviewForm={vi.fn()}
				reviewNotes=""
				setReviewNotes={vi.fn()}
				reviewing={false}
				onReview={vi.fn()}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Adicionar observações/ }),
		).toBeInTheDocument();
	});

	it("não renderiza botão quando isProfessional é false", () => {
		render(
			<ExamListItemReviewSection
				isProfessional={false}
				examStatus="UPLOADED"
				showReviewForm={false}
				setShowReviewForm={vi.fn()}
				reviewNotes=""
				setReviewNotes={vi.fn()}
				reviewing={false}
				onReview={vi.fn()}
			/>,
		);
		expect(
			screen.queryByRole("button", { name: /Adicionar observações/ }),
		).not.toBeInTheDocument();
	});

	it("não renderiza botão quando examStatus não é UPLOADED", () => {
		render(
			<ExamListItemReviewSection
				isProfessional={true}
				examStatus="PENDING"
				showReviewForm={false}
				setShowReviewForm={vi.fn()}
				reviewNotes=""
				setReviewNotes={vi.fn()}
				reviewing={false}
				onReview={vi.fn()}
			/>,
		);
		expect(
			screen.queryByRole("button", { name: /Adicionar observações/ }),
		).not.toBeInTheDocument();
	});

	it("renderiza form quando showReviewForm é true", () => {
		render(
			<ExamListItemReviewSection
				isProfessional={true}
				examStatus="UPLOADED"
				showReviewForm={true}
				setShowReviewForm={vi.fn()}
				reviewNotes=""
				setReviewNotes={vi.fn()}
				reviewing={false}
				onReview={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("textarea")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: /Salvar/ })).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /Cancelar/ }),
		).toBeInTheDocument();
	});

	it("chama setReviewNotes ao digitar na textarea", async () => {
		const handleSetReviewNotes = vi.fn();
		render(
			<ExamListItemReviewSection
				isProfessional={true}
				examStatus="UPLOADED"
				showReviewForm={true}
				setShowReviewForm={vi.fn()}
				reviewNotes=""
				setReviewNotes={handleSetReviewNotes}
				reviewing={false}
				onReview={vi.fn()}
			/>,
		);
		const textarea = screen.getByTestId("textarea");
		await userEvent.type(textarea, "Teste");
		expect(handleSetReviewNotes).toHaveBeenCalled();
	});

	it("chama onReview ao clicar em Salvar", async () => {
		const handleReview = vi.fn();
		render(
			<ExamListItemReviewSection
				isProfessional={true}
				examStatus="UPLOADED"
				showReviewForm={true}
				setShowReviewForm={vi.fn()}
				reviewNotes="Observação"
				setReviewNotes={vi.fn()}
				reviewing={false}
				onReview={handleReview}
			/>,
		);
		const saveButton = screen.getByRole("button", { name: /Salvar/ });
		await userEvent.click(saveButton);
		expect(handleReview).toHaveBeenCalled();
	});

	it("desabilita botão Salvar quando reviewing é true", () => {
		render(
			<ExamListItemReviewSection
				isProfessional={true}
				examStatus="UPLOADED"
				showReviewForm={true}
				setShowReviewForm={vi.fn()}
				reviewNotes="Observação"
				setReviewNotes={vi.fn()}
				reviewing={true}
				onReview={vi.fn()}
			/>,
		);
		const saveButton = screen.getByRole("button", { name: /Salvando/ });
		expect(saveButton).toBeDisabled();
	});
});
