import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "./alert";

describe("Alert Components", () => {
	describe("Alert", () => {
		it("renders alert with default role", () => {
			render(<Alert>Test alert</Alert>);
			expect(screen.getByRole("alert")).toBeInTheDocument();
		});

		it("renders alert with data-slot attribute", () => {
			render(<Alert data-testid="test-alert">Test</Alert>);
			expect(screen.getByTestId("test-alert")).toHaveAttribute(
				"data-slot",
				"alert",
			);
		});

		it("applies default variant class", () => {
			render(<Alert data-testid="test-alert">Test</Alert>);
			const alert = screen.getByTestId("test-alert");
			expect(alert).toHaveClass("bg-card");
			expect(alert).toHaveClass("text-card-foreground");
		});

		it("applies destructive variant class", () => {
			render(
				<Alert data-testid="test-alert" variant="destructive">
					Test
				</Alert>,
			);
			const alert = screen.getByTestId("test-alert");
			expect(alert).toHaveClass("text-destructive");
		});

		it("accepts custom className", () => {
			render(
				<Alert data-testid="test-alert" className="custom-class">
					Test
				</Alert>,
			);
			expect(screen.getByTestId("test-alert")).toHaveClass("custom-class");
		});

		it("renders children content", () => {
			render(<Alert>Alert content here</Alert>);
			expect(screen.getByText("Alert content here")).toBeInTheDocument();
		});

		it("applies grid layout classes", () => {
			render(<Alert data-testid="test-alert">Test</Alert>);
			const alert = screen.getByTestId("test-alert");
			expect(alert).toHaveClass("grid");
			expect(alert).toHaveClass("gap-0.5");
		});
	});

	describe("AlertTitle", () => {
		it("renders title with correct data slot", () => {
			render(<AlertTitle data-testid="test-title">Title</AlertTitle>);
			expect(screen.getByTestId("test-title")).toHaveAttribute(
				"data-slot",
				"alert-title",
			);
		});

		it("applies font-medium class", () => {
			render(<AlertTitle data-testid="test-title">Title</AlertTitle>);
			expect(screen.getByTestId("test-title")).toHaveClass("font-medium");
		});

		it("accepts custom className", () => {
			render(<AlertTitle className="custom">Title</AlertTitle>);
			expect(screen.getByText("Title")).toHaveClass("custom");
		});

		it("renders children", () => {
			render(<AlertTitle>Title text</AlertTitle>);
			expect(screen.getByText("Title text")).toBeInTheDocument();
		});

		it("applies link styling", () => {
			render(<AlertTitle data-testid="test-title">Title</AlertTitle>);
			expect(screen.getByTestId("test-title")).toHaveClass("[&_a]:underline");
		});
	});

	describe("AlertDescription", () => {
		it("renders description with correct data slot", () => {
			render(<AlertDescription data-testid="test-desc">Desc</AlertDescription>);
			expect(screen.getByTestId("test-desc")).toHaveAttribute(
				"data-slot",
				"alert-description",
			);
		});

		it("applies text-sm and muted-foreground classes", () => {
			render(<AlertDescription data-testid="test-desc">Desc</AlertDescription>);
			const desc = screen.getByTestId("test-desc");
			expect(desc).toHaveClass("text-sm");
			expect(desc).toHaveClass("text-muted-foreground");
		});

		it("accepts custom className", () => {
			render(<AlertDescription className="custom">Desc</AlertDescription>);
			expect(screen.getByText("Desc")).toHaveClass("custom");
		});

		it("renders children", () => {
			render(<AlertDescription>Description text</AlertDescription>);
			expect(screen.getByText("Description text")).toBeInTheDocument();
		});

		it("applies text-balance class", () => {
			render(<AlertDescription data-testid="test-desc">Desc</AlertDescription>);
			expect(screen.getByTestId("test-desc")).toHaveClass("text-balance");
		});
	});

	describe("AlertAction", () => {
		it("renders action with correct data slot", () => {
			render(<AlertAction data-testid="test-action">Action</AlertAction>);
			expect(screen.getByTestId("test-action")).toHaveAttribute(
				"data-slot",
				"alert-action",
			);
		});

		it("applies absolute positioning classes", () => {
			render(<AlertAction data-testid="test-action">Action</AlertAction>);
			const action = screen.getByTestId("test-action");
			expect(action).toHaveClass("absolute");
			expect(action).toHaveClass("top-2.5");
			expect(action).toHaveClass("right-3");
		});

		it("accepts custom className", () => {
			render(<AlertAction className="custom">Action</AlertAction>);
			expect(screen.getByText("Action")).toHaveClass("custom");
		});

		it("renders children", () => {
			render(<AlertAction>Action content</AlertAction>);
			expect(screen.getByText("Action content")).toBeInTheDocument();
		});

		it("accepts button element as child", () => {
			render(
				<AlertAction>
					<button type="button">Close</button>
				</AlertAction>,
			);
			expect(
				screen.getByRole("button", { name: /close/i }),
			).toBeInTheDocument();
		});
	});
});
