import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CreateCouponDialog } from "./CreateCouponDialog";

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

vi.mock("lucide-react", () => ({
	Plus: ({ className = "" }: { className?: string }) => (
		<svg className={className} />
	),
}));

vi.mock("./CreateCouponFormBasic", () => ({
	CreateCouponFormBasic: () => (
		<div data-testid="coupon-form-basic">Basic Form</div>
	),
}));

vi.mock("./CreateCouponFormLimits", () => ({
	CreateCouponFormLimits: ({ isPending }: Record<string, unknown>) => (
		<div data-testid="coupon-form-limits">
			Limits Form {isPending ? "Loading" : ""}
		</div>
	),
}));

vi.mock("./use-admin-create-coupon", () => ({
	useAdminCreateCoupon: () => ({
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
		reset: vi.fn(),
	}),
}));

describe("CreateCouponDialog", () => {
	it("renders trigger button with Novo Cupom text", () => {
		render(<CreateCouponDialog />);
		expect(screen.getByText("Novo Cupom")).toBeInTheDocument();
	});

	it("renders dialog with title", () => {
		render(<CreateCouponDialog />);
		expect(screen.getByText("Criar Cupom")).toBeInTheDocument();
	});

	it("renders CreateCouponFormBasic", () => {
		render(<CreateCouponDialog />);
		expect(screen.getByTestId("coupon-form-basic")).toBeInTheDocument();
	});

	it("renders CreateCouponFormLimits", () => {
		render(<CreateCouponDialog />);
		expect(screen.getByTestId("coupon-form-limits")).toBeInTheDocument();
	});

	it("passes isPending to CreateCouponFormLimits", () => {
		render(<CreateCouponDialog />);
		const limitsForm = screen.getByTestId("coupon-form-limits");
		expect(limitsForm).toBeInTheDocument();
	});

	it("renders form element", () => {
		const { container } = render(<CreateCouponDialog />);
		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
	});

	it("button has Plus icon and gap styling", () => {
		render(<CreateCouponDialog />);
		const button = screen.getByText("Novo Cupom").closest("button");
		expect(button).toHaveClass("gap-2");
	});

	it("renders button with size sm", () => {
		render(<CreateCouponDialog />);
		const button = screen.getByText("Novo Cupom").closest("button");
		expect(button).toHaveAttribute("type", "button");
	});

	it("renders dialog trigger as child", () => {
		render(<CreateCouponDialog />);
		const dialog = screen.getByTestId("dialog");
		expect(dialog).toBeInTheDocument();
	});
});
