import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		onClick,
		disabled,
		children,
		...props
	}: {
		onClick?: () => void;
		disabled?: boolean;
		children: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<button type="button" onClick={onClick} disabled={disabled} {...props}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({
		value,
		onChange,
		...props
	}: {
		value?: string | number;
		onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
		[key: string]: unknown;
	}) => <input type="text" value={value} onChange={onChange} {...props} />,
}));

vi.mock("@/components/ui/table", () => ({
	TableCell: ({ children }: { children: React.ReactNode }) => (
		<td>{children}</td>
	),
	TableRow: ({ children }: { children: React.ReactNode }) => (
		<tr>{children}</tr>
	),
}));

vi.mock("@/utils/constants/payment-type-labels", () => ({
	PAYMENT_TYPE_LABELS: {
		PIX: "Pix",
		CREDIT_CARD: "Cartão de Crédito",
		DEBIT_CARD: "Cartão de Débito",
	},
}));

vi.mock("@/utils/format-currency", () => ({
	formatCurrency: (value: number) => `R$ ${value.toFixed(2)}`,
}));

vi.mock("@/utils/format-percent", () => ({
	formatPercent: (value: number) =>
		`${new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value)}%`,
}));

import type { SystemFeeResponse } from "@/features/billing";
import { SystemFeeRow } from "./SystemFeeRow";

describe("SystemFeeRow", () => {
	const baseFee: SystemFeeResponse = {
		id: "fee-1",
		paymentType: "PIX",
		fixedFee: 2.5,
		percentageFee: 1.49,
		active: true,
	};

	it("renders payment type label", () => {
		render(
			<table>
				<tbody>
					<SystemFeeRow
						fee={baseFee}
						isEditing={false}
						fixedFee="2.50"
						setFixedFee={vi.fn()}
						percentageFee="1.49"
						setPercentageFee={vi.fn()}
						onSave={vi.fn()}
						onEdit={vi.fn()}
						onCancel={vi.fn()}
						saving={false}
					/>
				</tbody>
			</table>,
		);
		expect(screen.getByText("Pix")).toBeInTheDocument();
	});

	it("renders formatted fees when not editing", () => {
		render(
			<table>
				<tbody>
					<SystemFeeRow
						fee={baseFee}
						isEditing={false}
						fixedFee="2.50"
						setFixedFee={vi.fn()}
						percentageFee="1.49"
						setPercentageFee={vi.fn()}
						onSave={vi.fn()}
						onEdit={vi.fn()}
						onCancel={vi.fn()}
						saving={false}
					/>
				</tbody>
			</table>,
		);
		expect(screen.getByText("R$ 2.50")).toBeInTheDocument();
		expect(screen.getByText("1,5%")).toBeInTheDocument();
	});

	it("renders active status badge when active", () => {
		render(
			<table>
				<tbody>
					<SystemFeeRow
						fee={baseFee}
						isEditing={false}
						fixedFee="2.50"
						setFixedFee={vi.fn()}
						percentageFee="1.49"
						setPercentageFee={vi.fn()}
						onSave={vi.fn()}
						onEdit={vi.fn()}
						onCancel={vi.fn()}
						saving={false}
					/>
				</tbody>
			</table>,
		);
		expect(screen.getByText("Ativo")).toBeInTheDocument();
	});

	it("renders inactive status badge when not active", () => {
		render(
			<table>
				<tbody>
					<SystemFeeRow
						fee={{ ...baseFee, active: false }}
						isEditing={false}
						fixedFee="2.50"
						setFixedFee={vi.fn()}
						percentageFee="1.49"
						setPercentageFee={vi.fn()}
						onSave={vi.fn()}
						onEdit={vi.fn()}
						onCancel={vi.fn()}
						saving={false}
					/>
				</tbody>
			</table>,
		);
		expect(screen.getByText("Inativo")).toBeInTheDocument();
	});

	it("shows edit button when not editing", async () => {
		const onEdit = vi.fn();
		render(
			<table>
				<tbody>
					<SystemFeeRow
						fee={baseFee}
						isEditing={false}
						fixedFee="2.50"
						setFixedFee={vi.fn()}
						percentageFee="1.49"
						setPercentageFee={vi.fn()}
						onSave={vi.fn()}
						onEdit={onEdit}
						onCancel={vi.fn()}
						saving={false}
					/>
				</tbody>
			</table>,
		);
		const editButton = screen.getByText("Editar");
		await userEvent.click(editButton);
		expect(onEdit).toHaveBeenCalled();
	});

	it("shows save and cancel buttons when editing", async () => {
		const onSave = vi.fn();
		const onCancel = vi.fn();
		render(
			<table>
				<tbody>
					<SystemFeeRow
						fee={baseFee}
						isEditing
						fixedFee="2.50"
						setFixedFee={vi.fn()}
						percentageFee="1.49"
						setPercentageFee={vi.fn()}
						onSave={onSave}
						onEdit={vi.fn()}
						onCancel={onCancel}
						saving={false}
					/>
				</tbody>
			</table>,
		);
		const saveButton = screen.getByText("Salvar");
		const cancelButton = screen.getByText("Cancelar");
		await userEvent.click(saveButton);
		await userEvent.click(cancelButton);
		expect(onSave).toHaveBeenCalled();
		expect(onCancel).toHaveBeenCalled();
	});
});
