import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { AnalyticsPeriodSelect } from "@/components/analytics/professional-analytics/AnalyticsPeriodSelect";
import type { AnalyticsPeriodSelectProps } from "@/components/analytics/professional-analytics/AnalyticsPeriodSelect.types";

const defaultProps: AnalyticsPeriodSelectProps = {
	value: "30d",
	onChange: vi.fn(),
	disabled: false,
};

describe("AnalyticsPeriodSelect", () => {
	it("renderiza o fieldset com aria-label", () => {
		render(<AnalyticsPeriodSelect {...defaultProps} />);
		expect(screen.getByRole("group", { name: /Período/i })).toBeInTheDocument();
	});

	it("renderiza os três botões de período", () => {
		render(<AnalyticsPeriodSelect {...defaultProps} />);
		expect(
			screen.getByRole("button", { name: /30 dias/i }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /90 dias/i }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /12 meses/i }),
		).toBeInTheDocument();
	});

	it("marca o botão selecionado como pressionado", () => {
		render(<AnalyticsPeriodSelect {...defaultProps} value="30d" />);
		const button = screen.getByRole("button", { name: /30 dias/i });
		expect(button).toHaveAttribute("aria-pressed", "true");
	});

	it("marca outros botões como não pressionados", () => {
		render(<AnalyticsPeriodSelect {...defaultProps} value="30d" />);
		const button90 = screen.getByRole("button", { name: /90 dias/i });
		const button12 = screen.getByRole("button", { name: /12 meses/i });
		expect(button90).toHaveAttribute("aria-pressed", "false");
		expect(button12).toHaveAttribute("aria-pressed", "false");
	});

	it("chama onChange com '90d' ao selecionar 90 dias", async () => {
		const onChange = vi.fn();
		const user = userEvent.setup();
		render(<AnalyticsPeriodSelect {...defaultProps} onChange={onChange} />);
		await user.click(screen.getByRole("button", { name: /90 dias/i }));
		expect(onChange).toHaveBeenCalledWith("90d");
	});

	it("chama onChange com '12m' ao selecionar 12 meses", async () => {
		const onChange = vi.fn();
		const user = userEvent.setup();
		render(<AnalyticsPeriodSelect {...defaultProps} onChange={onChange} />);
		await user.click(screen.getByRole("button", { name: /12 meses/i }));
		expect(onChange).toHaveBeenCalledWith("12m");
	});

	it("chama onChange com '30d' ao selecionar 30 dias", async () => {
		const onChange = vi.fn();
		const user = userEvent.setup();
		render(
			<AnalyticsPeriodSelect
				{...defaultProps}
				value="90d"
				onChange={onChange}
			/>,
		);
		await user.click(screen.getByRole("button", { name: /30 dias/i }));
		expect(onChange).toHaveBeenCalledWith("30d");
	});

	it("desabilita todos os botões quando disabled é true", () => {
		render(<AnalyticsPeriodSelect {...defaultProps} disabled={true} />);
		expect(screen.getByRole("button", { name: /30 dias/i })).toBeDisabled();
		expect(screen.getByRole("button", { name: /90 dias/i })).toBeDisabled();
		expect(screen.getByRole("button", { name: /12 meses/i })).toBeDisabled();
	});

	it("habilita todos os botões quando disabled é false", () => {
		render(<AnalyticsPeriodSelect {...defaultProps} disabled={false} />);
		expect(screen.getByRole("button", { name: /30 dias/i })).not.toBeDisabled();
		expect(screen.getByRole("button", { name: /90 dias/i })).not.toBeDisabled();
		expect(
			screen.getByRole("button", { name: /12 meses/i }),
		).not.toBeDisabled();
	});

	it("atualiza aria-pressed ao mudar o value", () => {
		const { rerender } = render(
			<AnalyticsPeriodSelect {...defaultProps} value="30d" />,
		);
		expect(screen.getByRole("button", { name: /30 dias/i })).toHaveAttribute(
			"aria-pressed",
			"true",
		);

		rerender(<AnalyticsPeriodSelect {...defaultProps} value="90d" />);
		expect(screen.getByRole("button", { name: /30 dias/i })).toHaveAttribute(
			"aria-pressed",
			"false",
		);
		expect(screen.getByRole("button", { name: /90 dias/i })).toHaveAttribute(
			"aria-pressed",
			"true",
		);
	});

	it("renderiza com bordas e padding adequados", () => {
		const { container } = render(<AnalyticsPeriodSelect {...defaultProps} />);
		const fieldset = container.querySelector("fieldset");
		expect(fieldset).toHaveClass("rounded-lg", "border", "p-1");
	});

	it("renderiza os botões com tamanho pequeno", () => {
		render(<AnalyticsPeriodSelect {...defaultProps} />);
		const buttons = screen.getAllByRole("button");
		buttons.forEach((btn) => {
			expect(btn).toHaveClass("h-8");
		});
	});
});
