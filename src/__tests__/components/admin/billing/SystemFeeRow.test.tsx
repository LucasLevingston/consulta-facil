import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { SystemFeeRow } from "@/components/admin/billing/SystemFeeRow";
import type { SystemFeeRowProps } from "@/components/admin/billing/SystemFeeRow.types";

const mockFee = {
	id: "fee-1",
	paymentType: "PIX",
	fixedFee: 1.5,
	percentageFee: 0.99,
	active: true,
};

const defaultProps: SystemFeeRowProps = {
	fee: mockFee,
	isEditing: false,
	fixedFee: "1.5",
	setFixedFee: vi.fn(),
	percentageFee: "0.99",
	setPercentageFee: vi.fn(),
	onSave: vi.fn(),
	onEdit: vi.fn(),
	onCancel: vi.fn(),
	saving: false,
};

describe("SystemFeeRow", () => {
	it("renderiza o tipo de pagamento corretamente", () => {
		render(<SystemFeeRow {...defaultProps} />);
		expect(screen.getByText("PIX")).toBeInTheDocument();
	});

	it("exibe o status ativo com ícone verde", () => {
		render(<SystemFeeRow {...defaultProps} />);
		expect(screen.getByText("Ativo")).toBeInTheDocument();
		const badge = screen.getByText("Ativo").closest("span");
		expect(badge).toHaveClass("text-emerald-600");
	});

	it("exibe o status inativo com ícone cinza", () => {
		render(
			<SystemFeeRow {...defaultProps} fee={{ ...mockFee, active: false }} />,
		);
		expect(screen.getByText("Inativo")).toBeInTheDocument();
		const badge = screen.getByText("Inativo").closest("span");
		expect(badge).toHaveClass("text-muted-foreground");
	});

	it("renderiza valores formatados em modo de visualização", () => {
		const { container } = render(<SystemFeeRow {...defaultProps} />);
		// Os valores aparecem como formatados
		expect(container.textContent).toMatch(/1[.,]50/);
		expect(container.textContent).toMatch(/99/);
	});

	it("mostra campos de input durante edição", async () => {
		const { container } = render(
			<SystemFeeRow {...defaultProps} isEditing={true} />,
		);
		const inputs = container.querySelectorAll('input[type="number"]');
		expect(inputs).toHaveLength(2);
		expect(inputs[0]).toHaveValue(1.5);
		expect(inputs[1]).toHaveValue(0.99);
	});

	it("chama setFixedFee ao alterar o valor fixo", async () => {
		const setFixedFee = vi.fn();
		const user = userEvent.setup();
		const { container } = render(
			<SystemFeeRow
				{...defaultProps}
				isEditing={true}
				setFixedFee={setFixedFee}
			/>,
		);
		const inputs = container.querySelectorAll('input[type="number"]');
		await user.clear(inputs[0] as HTMLInputElement);
		await user.type(inputs[0] as HTMLInputElement, "2.5");
		expect(setFixedFee).toHaveBeenCalled();
	});

	it("chama setPercentageFee ao alterar o valor percentual", async () => {
		const setPercentageFee = vi.fn();
		const user = userEvent.setup();
		const { container } = render(
			<SystemFeeRow
				{...defaultProps}
				isEditing={true}
				setPercentageFee={setPercentageFee}
			/>,
		);
		const inputs = container.querySelectorAll('input[type="number"]');
		await user.clear(inputs[1] as HTMLInputElement);
		await user.type(inputs[1] as HTMLInputElement, "1.5");
		expect(setPercentageFee).toHaveBeenCalled();
	});

	it("mostra botão Editar em modo de visualização", () => {
		render(<SystemFeeRow {...defaultProps} isEditing={false} />);
		expect(screen.getByRole("button", { name: /Editar/i })).toBeInTheDocument();
	});

	it("chama onEdit ao clicar em Editar", async () => {
		const onEdit = vi.fn();
		const user = userEvent.setup();
		render(<SystemFeeRow {...defaultProps} onEdit={onEdit} />);
		await user.click(screen.getByRole("button", { name: /Editar/i }));
		expect(onEdit).toHaveBeenCalled();
	});

	it("mostra botões Salvar e Cancelar durante edição", () => {
		render(<SystemFeeRow {...defaultProps} isEditing={true} />);
		expect(screen.getByRole("button", { name: /Salvar/i })).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /Cancelar/i }),
		).toBeInTheDocument();
	});

	it("chama onCancel ao clicar em Cancelar", async () => {
		const onCancel = vi.fn();
		const user = userEvent.setup();
		render(
			<SystemFeeRow {...defaultProps} isEditing={true} onCancel={onCancel} />,
		);
		await user.click(screen.getByRole("button", { name: /Cancelar/i }));
		expect(onCancel).toHaveBeenCalled();
	});

	it("chama onSave ao clicar em Salvar", async () => {
		const onSave = vi.fn();
		const user = userEvent.setup();
		render(<SystemFeeRow {...defaultProps} isEditing={true} onSave={onSave} />);
		await user.click(screen.getByRole("button", { name: /Salvar/i }));
		expect(onSave).toHaveBeenCalled();
	});

	it("desabilita botão Salvar quando saving é true", () => {
		render(<SystemFeeRow {...defaultProps} isEditing={true} saving={true} />);
		const saveButton = screen.getByRole("button", { name: /Salvar/i });
		expect(saveButton).toBeDisabled();
	});
});
