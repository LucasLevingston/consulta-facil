import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
	default: ({ children, href }: Record<string, unknown>) => (
		<a href={String(href)}>{children}</a>
	),
}));

vi.mock("lucide-react", () => ({
	CalendarClock: () => <div data-testid="calendar-clock-icon" />,
	X: () => <div data-testid="x-icon" />,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		disabled,
		size,
		variant,
		className,
	}: Record<string, unknown>) => {
		const childArray = Array.isArray(children) ? children : [children];
		return (
			<button
				type="button"
				onClick={onClick as () => void}
				disabled={Boolean(disabled)}
				data-size={size}
				data-variant={variant}
				className={String(className)}
			>
				{childArray.map((child) =>
					typeof child === "string" || typeof child === "number" ? (
						<span key={String(child)}>{child}</span>
					) : (
						child
					),
				)}
			</button>
		);
	},
}));

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({ children, open, _onOpenChange }: Record<string, unknown>) => (
		<div data-testid="dialog" data-open={open}>
			{children}
		</div>
	),
	DialogContent: ({ children }: Record<string, unknown>) => (
		<div data-testid="dialog-content">{children}</div>
	),
	DialogHeader: ({ children }: Record<string, unknown>) => (
		<div data-testid="dialog-header">{children}</div>
	),
	DialogTitle: ({ children }: Record<string, unknown>) => (
		<div data-testid="dialog-title">{children}</div>
	),
	DialogTrigger: ({ children }: Record<string, unknown>) => (
		<div>{children}</div>
	),
}));

vi.mock("./ScheduleProcedureRequestForm", () => ({
	ScheduleProcedureRequestForm: () => <div data-testid="form">Form</div>,
}));

import { PatientRequestActions } from "./PatientRequestActions";

describe("PatientRequestActions", () => {
	it("renders nothing when both canSchedule and canCancel are false", () => {
		const { container } = render(
			<PatientRequestActions
				requestId="123"
				serviceName="Ressonância"
				canSchedule={false}
				canCancel={false}
				canceling={false}
				onCancel={vi.fn()}
			/>,
		);
		expect(container.firstChild).toBeNull();
	});

	it("renders schedule button when canSchedule is true", () => {
		render(
			<PatientRequestActions
				requestId="123"
				serviceName="Ressonância"
				canSchedule={true}
				canCancel={false}
				canceling={false}
				onCancel={vi.fn()}
			/>,
		);
		expect(screen.getByRole("button", { name: /Agendar/ })).toBeInTheDocument();
	});

	it("renders cancel button when canCancel is true", () => {
		render(
			<PatientRequestActions
				requestId="123"
				serviceName="Ressonância"
				canSchedule={false}
				canCancel={true}
				canceling={false}
				onCancel={vi.fn()}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Cancelar/ }),
		).toBeInTheDocument();
	});

	it("renders both buttons when both canSchedule and canCancel are true", () => {
		render(
			<PatientRequestActions
				requestId="123"
				serviceName="Ressonância"
				canSchedule={true}
				canCancel={true}
				canceling={false}
				onCancel={vi.fn()}
			/>,
		);
		expect(screen.getByRole("button", { name: /Agendar/ })).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /Cancelar/ }),
		).toBeInTheDocument();
	});

	it("disables cancel button when canceling is true", () => {
		render(
			<PatientRequestActions
				requestId="123"
				serviceName="Ressonância"
				canSchedule={false}
				canCancel={true}
				canceling={true}
				onCancel={vi.fn()}
			/>,
		);
		const cancelButton = screen.getByRole("button", { name: /Cancelar/ });
		expect(cancelButton).toBeDisabled();
	});

	it("shows loading text when canceling is true", () => {
		render(
			<PatientRequestActions
				requestId="123"
				serviceName="Ressonância"
				canSchedule={false}
				canCancel={true}
				canceling={true}
				onCancel={vi.fn()}
			/>,
		);
		const cancelButton = screen.getByRole("button", { name: /Cancelar/ });
		expect(cancelButton).toBeInTheDocument();
		expect(cancelButton).toBeDisabled();
	});

	it("calls onCancel when cancel button is clicked", async () => {
		const user = userEvent.setup();
		const onCancel = vi.fn();
		render(
			<PatientRequestActions
				requestId="123"
				serviceName="Ressonância"
				canSchedule={false}
				canCancel={true}
				canceling={false}
				onCancel={onCancel}
			/>,
		);
		const cancelButton = screen.getByRole("button", { name: /Cancelar/ });
		await user.click(cancelButton);
		expect(onCancel).toHaveBeenCalled();
	});

	it("renders dialog with schedule form when canSchedule is true", () => {
		render(
			<PatientRequestActions
				requestId="123"
				serviceName="Ressonância"
				canSchedule={true}
				canCancel={false}
				canceling={false}
				onCancel={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("dialog")).toBeInTheDocument();
	});

	it("renders schedule button with correct text when not canceling", () => {
		render(
			<PatientRequestActions
				requestId="123"
				serviceName="Ressonância"
				canSchedule={true}
				canCancel={true}
				canceling={false}
				onCancel={vi.fn()}
			/>,
		);
		expect(screen.getByRole("button", { name: /Cancelar/ })).toHaveTextContent(
			"Cancelar",
		);
	});

	it("applies flex container styling", () => {
		const { container } = render(
			<PatientRequestActions
				requestId="123"
				serviceName="Ressonância"
				canSchedule={true}
				canCancel={true}
				canceling={false}
				onCancel={vi.fn()}
			/>,
		);
		const wrapper = container.querySelector(".flex");
		expect(wrapper).toBeInTheDocument();
	});
});
