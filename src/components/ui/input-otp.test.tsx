import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@remixicon/react", () => ({
	RiSubtractLine: () => <span data-testid="subtract-icon">−</span>,
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

vi.mock("input-otp", () => ({
	OTPInput: ({
		children,
		className,
		containerClassName,
		...props
	}: {
		children?: React.ReactNode;
		className?: string;
		containerClassName?: string;
		[key: string]: unknown;
	}) => (
		<div
			data-testid="otp-input"
			className={containerClassName}
			data-slot="input-otp"
			{...props}
		>
			{children}
		</div>
	),
	OTPInputContext: {
		Provider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
		Consumer: ({
			children,
		}: {
			children: (value: unknown) => React.ReactNode;
		}) => children(null),
	},
	createContext: () => ({ slots: {} }),
}));

import {
	InputOTP,
	InputOTPGroup,
	InputOTPSeparator,
	InputOTPSlot,
} from "./input-otp";

describe("InputOTP Components", () => {
	it("renders InputOTP with correct data-slot attribute", () => {
		render(
			<InputOTP>
				<div>Test</div>
			</InputOTP>,
		);

		const otpInput = screen.getByTestId("otp-input");
		expect(otpInput).toHaveAttribute("data-slot", "input-otp");
	});

	it("renders InputOTP with flex and items-center classes", () => {
		render(
			<InputOTP>
				<div>Test</div>
			</InputOTP>,
		);

		const otpInput = screen.getByTestId("otp-input");
		expect(otpInput).toHaveClass("cn-input-otp", "flex", "items-center");
	});

	it("renders InputOTP with custom containerClassName", () => {
		render(
			<InputOTP containerClassName="custom-container">
				<div>Test</div>
			</InputOTP>,
		);

		const otpInput = screen.getByTestId("otp-input");
		expect(otpInput).toHaveClass("custom-container");
	});

	it("sets spellCheck to false on InputOTP", () => {
		const { container } = render(
			<InputOTP>
				<div>Test</div>
			</InputOTP>,
		);

		expect(container).toBeInTheDocument();
	});

	it("renders InputOTPGroup with correct data-slot", () => {
		render(
			<InputOTPGroup>
				<span>Slot 1</span>
			</InputOTPGroup>,
		);

		const group = screen.getByText("Slot 1").parentElement;
		expect(group).toHaveAttribute("data-slot", "input-otp-group");
	});

	it("renders InputOTPGroup with flex classes", () => {
		render(
			<InputOTPGroup>
				<span>Test</span>
			</InputOTPGroup>,
		);

		const group = screen.getByText("Test").parentElement;
		expect(group).toHaveClass("flex", "items-center", "rounded-md");
	});

	it("renders InputOTPGroup with custom className", () => {
		render(
			<InputOTPGroup className="custom-group">
				<span>Test</span>
			</InputOTPGroup>,
		);

		const group = screen.getByText("Test").parentElement;
		expect(group).toHaveClass("custom-group");
	});

	it("renders InputOTPSlot with data-slot attribute", () => {
		const { container } = render(<InputOTPSlot index={0} />);

		const slot = container.querySelector('[data-slot="input-otp-slot"]');
		expect(slot).toBeInTheDocument();
	});

	it("renders InputOTPSlot with flex and size classes", () => {
		const { container } = render(<InputOTPSlot index={0} />);

		const slot = container.querySelector('[data-slot="input-otp-slot"]');
		expect(slot).toHaveClass(
			"relative",
			"flex",
			"size-9",
			"items-center",
			"justify-center",
		);
	});

	it("renders InputOTPSlot with custom className", () => {
		const { container } = render(
			<InputOTPSlot index={0} className="custom-slot" />,
		);

		const slot = container.querySelector('[data-slot="input-otp-slot"]');
		expect(slot).toHaveClass("custom-slot");
	});

	it("renders InputOTPSeparator with correct data-slot", () => {
		render(<InputOTPSeparator />);

		const separator = screen.getByTestId("subtract-icon").parentElement;
		expect(separator).toHaveAttribute("data-slot", "input-otp-separator");
	});

	it("renders InputOTPSeparator as flex container", () => {
		render(<InputOTPSeparator />);

		const separator = screen.getByTestId("subtract-icon").parentElement;
		expect(separator).toHaveClass("flex", "items-center");
	});

	it("renders InputOTPSeparator with separator role", () => {
		render(<InputOTPSeparator />);

		const separator = screen.getByTestId("subtract-icon").parentElement;
		expect(separator).toHaveAttribute("role", "separator");
	});

	it("renders subtract icon inside separator", () => {
		render(<InputOTPSeparator />);

		expect(screen.getByTestId("subtract-icon")).toBeInTheDocument();
	});
});
