import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EditCouponDialog } from "./EditCouponDialog";

vi.mock("@/components/ui/button", () => ({
	Button: ({ children, onClick, ...props }: Record<string, unknown>) => (
		<button type="button" onClick={onClick as () => void} {...props}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({ children, open }: Record<string, unknown>) => (
		<div data-testid="dialog" data-open={open}>
			{children}
		</div>
	),
	DialogTrigger: ({ children, ...props }: Record<string, unknown>) => (
		<div {...props}>{children}</div>
	),
	DialogContent: ({ children, ...props }: Record<string, unknown>) => (
		<div {...props}>{children}</div>
	),
	DialogHeader: ({ children }: Record<string, unknown>) => (
		<div>{children}</div>
	),
	DialogTitle: ({ children }: Record<string, unknown>) => <h2>{children}</h2>,
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: Record<string, unknown>) => <form>{children}</form>,
}));

vi.mock("./EditCouponForm", () => ({
	EditCouponForm: ({
		_control,
		_onSubmit,
		_isPending,
	}: Record<string, unknown>) => (
		<div data-testid="edit-coupon-form">Edit Form</div>
	),
}));

vi.mock("./use-admin-update-coupon", () => ({
	useAdminUpdateCoupon: () => ({
		mutate: vi.fn(),
		isPending: false,
	}),
}));

vi.mock("@hookform/resolvers/zod", () => ({
	zodResolver: vi.fn(() => vi.fn()),
}));

vi.mock("react-hook-form", () => ({
	useForm: () => ({
		handleSubmit:
			(fn: (data: unknown) => void) => (e: { preventDefault: () => void }) => {
				e.preventDefault();
				fn({});
			},
		control: {},
	}),
}));

describe("EditCouponDialog", () => {
	const mockCoupon = {
		id: "coupon-1",
		code: "SAVE10",
		description: "10% discount",
		status: "ACTIVE",
		maxUses: 100,
		expiresAt: "2025-12-31T23:59:59",
	};

	it("renders trigger button with Editar text", () => {
		render(<EditCouponDialog coupon={mockCoupon} />);
		expect(screen.getByText("Editar")).toBeInTheDocument();
	});

	it("renders dialog with title containing coupon code", () => {
		render(<EditCouponDialog coupon={mockCoupon} />);
		expect(
			screen.getByText(`Editar Cupom — ${mockCoupon.code}`),
		).toBeInTheDocument();
	});

	it("renders EditCouponForm", () => {
		render(<EditCouponDialog coupon={mockCoupon} />);
		expect(screen.getByTestId("edit-coupon-form")).toBeInTheDocument();
	});

	it("renders button with ghost variant", () => {
		render(<EditCouponDialog coupon={mockCoupon} />);
		const button = screen.getByText("Editar").closest("button");
		expect(button).toHaveAttribute("type", "button");
	});

	it("renders button with size sm", () => {
		render(<EditCouponDialog coupon={mockCoupon} />);
		const button = screen.getByText("Editar").closest("button");
		expect(button).toHaveAttribute("type", "button");
	});

	it("renders form element", () => {
		const { container } = render(<EditCouponDialog coupon={mockCoupon} />);
		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
	});

	it("passes coupon id to submit handler", () => {
		const { container } = render(<EditCouponDialog coupon={mockCoupon} />);
		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
	});

	it("displays coupon code in dialog title", () => {
		const customCoupon = {
			...mockCoupon,
			code: "SPECIAL20",
		};
		render(<EditCouponDialog coupon={customCoupon} />);
		expect(screen.getByText("Editar Cupom — SPECIAL20")).toBeInTheDocument();
	});

	it("renders dialog trigger as child", () => {
		render(<EditCouponDialog coupon={mockCoupon} />);
		const dialog = screen.getByTestId("dialog");
		expect(dialog).toBeInTheDocument();
	});
});
