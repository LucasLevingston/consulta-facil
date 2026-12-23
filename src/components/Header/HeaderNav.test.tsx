import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HeaderNav } from "./HeaderNav";

function MockIcon({ className }: { className?: string }) {
	return <svg className={className} data-testid="icon" />;
}

const items = [
	{ title: "Início", url: "/", icon: MockIcon },
	{ title: "Agenda", url: "/dashboard/schedule", icon: MockIcon },
	{ title: "Pacientes", url: "/dashboard/patients", icon: MockIcon },
];

describe("HeaderNav", () => {
	it("renders all nav items", () => {
		render(
			<HeaderNav items={items} isActive={vi.fn().mockReturnValue(false)} />,
		);
		expect(screen.getByText("Início")).toBeInTheDocument();
		expect(screen.getByText("Agenda")).toBeInTheDocument();
		expect(screen.getByText("Pacientes")).toBeInTheDocument();
	});

	it("renders links with correct hrefs", () => {
		render(
			<HeaderNav items={items} isActive={vi.fn().mockReturnValue(false)} />,
		);
		expect(screen.getByRole("link", { name: /Agenda/i })).toHaveAttribute(
			"href",
			"/dashboard/schedule",
		);
	});

	it("applies active styles to active item", () => {
		render(
			<HeaderNav
				items={items}
				isActive={(url) => url === "/dashboard/schedule"}
			/>,
		);
		const activeLink = screen.getByRole("link", { name: /Agenda/i });
		expect(activeLink).toHaveClass("text-primary");
	});
});
