import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
	default: ({
		children,
		href,
		...props
	}: {
		children: React.ReactNode;
		href: string;
	}) => (
		<a href={href} {...props}>
			{children}
		</a>
	),
}));

import SocialAuthButtons from "./SocialAuthButtons";

describe("SocialAuthButtons", () => {
	it("renders google button with aria-label", () => {
		const mockClick = vi.fn();
		render(<SocialAuthButtons onGoogleClick={mockClick} />);
		expect(
			screen.getByRole("button", { name: "Entrar com Google" }),
		).toBeInTheDocument();
	});

	it("calls onGoogleClick when google button is clicked", async () => {
		const user = userEvent.setup();
		const mockClick = vi.fn();
		render(<SocialAuthButtons onGoogleClick={mockClick} />);

		const button = screen.getByRole("button", { name: "Entrar com Google" });
		await user.click(button);

		expect(mockClick).toHaveBeenCalledOnce();
	});

	it("disables google button when googleDisabled is true", () => {
		const mockClick = vi.fn();
		render(<SocialAuthButtons onGoogleClick={mockClick} googleDisabled />);

		const button = screen.getByRole("button", { name: "Entrar com Google" });
		expect(button).toBeDisabled();
	});

	it("shows loading text when googleLoading is true", () => {
		const mockClick = vi.fn();
		render(<SocialAuthButtons onGoogleClick={mockClick} googleLoading />);
		expect(screen.getByText(/entrando\.\.\./i)).toBeInTheDocument();
	});

	it("renders magic link email authentication option", () => {
		const mockClick = vi.fn();
		render(<SocialAuthButtons onGoogleClick={mockClick} />);
		const emailLink = screen.getByRole("link", {
			name: /entrar com link no e-mail/i,
		});
		expect(emailLink).toBeInTheDocument();
		expect(emailLink).toHaveAttribute("href", "/auth/magic-link");
	});
});
