import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => {
		return classes
			.filter((c) => typeof c === "string")
			.join(" ")
			.trim();
	},
}));

vi.mock("class-variance-authority", () => ({
	cva: (
		_base: string,
		config: { variants?: unknown; defaultVariants?: unknown },
	) => {
		return (_props?: unknown) => {
			return "mocked-classes";
		};
	},
}));

vi.mock("lucide-react", () => ({
	X: () => <div data-testid="close-icon">×</div>,
}));

vi.mock("@radix-ui/react-toast", () => ({
	Provider: ({ children, ...props }: unknown) => (
		<div data-testid="toast-provider" {...props}>
			{children}
		</div>
	),
	Viewport: ({ children, ...props }: unknown & { ref?: unknown }) => (
		<div data-testid="toast-viewport" {...props}>
			{children}
		</div>
	),
	Root: ({ children, ...props }: unknown & { ref?: unknown }) => (
		<div data-testid="toast-root" {...props}>
			{children}
		</div>
	),
	Title: ({ children, ...props }: unknown & { ref?: unknown }) => (
		<div data-testid="toast-title" {...props}>
			{children}
		</div>
	),
	Description: ({ children, ...props }: unknown & { ref?: unknown }) => (
		<div data-testid="toast-description" {...props}>
			{children}
		</div>
	),
	Action: ({ children, ...props }: unknown & { ref?: unknown }) => (
		<button type="button" data-testid="toast-action" {...props}>
			{children}
		</button>
	),
	Close: ({ children, ...props }: unknown & { ref?: unknown }) => (
		<button type="button" data-testid="toast-close" {...props}>
			{children}
		</button>
	),
}));

import {
	Toast,
	ToastAction,
	ToastClose,
	ToastDescription,
	ToastProvider,
	ToastTitle,
	ToastViewport,
} from "./toast";

describe("Toast Components", () => {
	describe("ToastProvider", () => {
		it("renders toast provider", () => {
			render(<ToastProvider>content</ToastProvider>);
			expect(screen.getByTestId("toast-provider")).toBeInTheDocument();
		});

		it("passes through props", () => {
			render(<ToastProvider data-custom="test">content</ToastProvider>);
			expect(screen.getByTestId("toast-provider")).toHaveAttribute(
				"data-custom",
				"test",
			);
		});

		it("renders children", () => {
			render(
				<ToastProvider>
					<div>child content</div>
				</ToastProvider>,
			);
			expect(screen.getByText("child content")).toBeInTheDocument();
		});
	});

	describe("ToastViewport", () => {
		it("renders viewport", () => {
			render(<ToastViewport />);
			expect(screen.getByTestId("toast-viewport")).toBeInTheDocument();
		});

		it("applies default viewport classes", () => {
			render(<ToastViewport />);
			const viewport = screen.getByTestId("toast-viewport");
			expect(viewport).toHaveClass("fixed");
			expect(viewport).toHaveClass("top-0");
		});

		it("accepts custom className", () => {
			render(<ToastViewport className="custom-class" />);
			expect(screen.getByTestId("toast-viewport")).toHaveClass("custom-class");
		});
	});

	describe("Toast", () => {
		it("renders toast root", () => {
			render(<Toast>content</Toast>);
			expect(screen.getByTestId("toast-root")).toBeInTheDocument();
		});

		it("renders with variant prop", () => {
			render(<Toast variant="default">content</Toast>);
			expect(screen.getByTestId("toast-root")).toBeInTheDocument();
		});

		it("accepts destructive variant prop", () => {
			render(<Toast variant="destructive">content</Toast>);
			expect(screen.getByTestId("toast-root")).toBeInTheDocument();
		});

		it("renders children content", () => {
			render(<Toast>Test content</Toast>);
			expect(screen.getByText("Test content")).toBeInTheDocument();
		});

		it("accepts custom className", () => {
			render(<Toast className="custom-toast">content</Toast>);
			expect(screen.getByTestId("toast-root")).toHaveClass("custom-toast");
		});

		it("accepts custom props", () => {
			render(<Toast data-custom="value">content</Toast>);
			expect(screen.getByTestId("toast-root")).toHaveAttribute(
				"data-custom",
				"value",
			);
		});
	});

	describe("ToastTitle", () => {
		it("renders title", () => {
			render(<ToastTitle>Title text</ToastTitle>);
			expect(screen.getByTestId("toast-title")).toBeInTheDocument();
		});

		it("applies text styling", () => {
			render(<ToastTitle>Title</ToastTitle>);
			expect(screen.getByTestId("toast-title")).toHaveClass("text-sm");
			expect(screen.getByTestId("toast-title")).toHaveClass("font-semibold");
		});

		it("accepts custom className", () => {
			render(<ToastTitle className="custom-title">Title</ToastTitle>);
			expect(screen.getByTestId("toast-title")).toHaveClass("custom-title");
		});

		it("renders title text content", () => {
			render(<ToastTitle>Success message</ToastTitle>);
			expect(screen.getByText("Success message")).toBeInTheDocument();
		});
	});

	describe("ToastDescription", () => {
		it("renders description", () => {
			render(<ToastDescription>Description text</ToastDescription>);
			expect(screen.getByTestId("toast-description")).toBeInTheDocument();
		});

		it("applies text styling", () => {
			render(<ToastDescription>Description</ToastDescription>);
			expect(screen.getByTestId("toast-description")).toHaveClass("text-sm");
			expect(screen.getByTestId("toast-description")).toHaveClass("opacity-90");
		});

		it("accepts custom className", () => {
			render(
				<ToastDescription className="custom-desc">
					Description
				</ToastDescription>,
			);
			expect(screen.getByTestId("toast-description")).toHaveClass(
				"custom-desc",
			);
		});

		it("renders description text content", () => {
			render(<ToastDescription>Details here</ToastDescription>);
			expect(screen.getByText("Details here")).toBeInTheDocument();
		});
	});

	describe("ToastAction", () => {
		it("renders action button", () => {
			render(<ToastAction>Action</ToastAction>);
			expect(screen.getByTestId("toast-action")).toBeInTheDocument();
		});

		it("accepts custom className", () => {
			render(<ToastAction className="custom-action">Action</ToastAction>);
			expect(screen.getByTestId("toast-action")).toHaveClass("custom-action");
		});

		it("renders as button", () => {
			render(<ToastAction>Click me</ToastAction>);
			expect(
				screen.getByRole("button", { name: "Click me" }),
			).toBeInTheDocument();
		});

		it("applies action styling", () => {
			render(<ToastAction>Action</ToastAction>);
			const action = screen.getByTestId("toast-action");
			expect(action).toHaveClass("inline-flex");
		});
	});

	describe("ToastClose", () => {
		it("renders close button", () => {
			render(<ToastClose />);
			expect(screen.getByTestId("toast-close")).toBeInTheDocument();
		});

		it("applies close button styling", () => {
			render(<ToastClose />);
			const closeBtn = screen.getByTestId("toast-close");
			expect(closeBtn).toHaveClass("absolute");
			expect(closeBtn).toHaveClass("right-2");
			expect(closeBtn).toHaveClass("top-2");
		});

		it("renders with close icon", () => {
			render(<ToastClose />);
			expect(screen.getByTestId("close-icon")).toBeInTheDocument();
		});

		it("accepts custom className", () => {
			render(<ToastClose className="custom-close" />);
			expect(screen.getByTestId("toast-close")).toHaveClass("custom-close");
		});

		it("accepts custom props", () => {
			render(<ToastClose data-custom="value" />);
			expect(screen.getByTestId("toast-close")).toHaveAttribute(
				"data-custom",
				"value",
			);
		});
	});
});
