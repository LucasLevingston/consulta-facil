import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./UserForm/UserForm", () => ({
	UserForm: () => <div data-testid="user-form">User Form</div>,
}));

import { UserForm } from "./UserForm";

describe("UserForm barrel export", () => {
	it("exports UserForm component", () => {
		render(<UserForm />);

		expect(screen.getByTestId("user-form")).toBeInTheDocument();
	});

	it("renders without props", () => {
		const { container } = render(<UserForm />);

		expect(container.firstChild).toBeInTheDocument();
	});

	it("component is a valid React component", () => {
		expect(UserForm).toBeDefined();
		expect(typeof UserForm).toBe("function");
	});

	it("renders correctly when mounted", () => {
		render(<UserForm />);

		const element = screen.getByTestId("user-form");
		expect(element).toHaveTextContent("User Form");
	});

	it("component returns JSX when invoked", () => {
		const result = UserForm();

		expect(result).toBeDefined();
		expect(result.type).toBeDefined();
	});

	it("renders consistent content across re-renders", () => {
		const { rerender } = render(<UserForm />);

		expect(screen.getByTestId("user-form")).toBeInTheDocument();

		rerender(<UserForm />);

		expect(screen.getByTestId("user-form")).toBeInTheDocument();
		expect(screen.getByText("User Form")).toBeInTheDocument();
	});
});
