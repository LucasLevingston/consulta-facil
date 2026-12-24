import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { StatCard } from "./StatCard";

describe("StatCard", () => {
	it("renders the count number", () => {
		render(
			<StatCard
				count={42}
				label="Confirmadas"
				type="CONFIRMED"
				onActive={false}
			/>,
		);

		expect(screen.getByText("42")).toBeInTheDocument();
	});

	it("renders the label text", () => {
		render(
			<StatCard
				count={10}
				label="Consultas Pendentes"
				type="PENDING"
				onActive={false}
			/>,
		);

		expect(screen.getByText("Consultas Pendentes")).toBeInTheDocument();
	});

	it("renders as a button element", () => {
		render(<StatCard count={5} label="Test" type="ALL" onActive={false} />);

		const button = screen.getByRole("button");
		expect(button).toBeInTheDocument();
		expect(button.tagName).toBe("BUTTON");
	});

	it("calls onClick handler when clicked", async () => {
		const handleClick = vi.fn();
		const user = userEvent.setup();

		render(
			<StatCard
				count={15}
				label="Test Label"
				type="COMPLETED"
				onClick={handleClick}
				onActive={false}
			/>,
		);

		const button = screen.getByRole("button");
		await user.click(button);

		expect(handleClick).toHaveBeenCalledOnce();
	});

	it("displays correct styling for CONFIRMED status", () => {
		const { container } = render(
			<StatCard
				count={8}
				label="Confirmadas"
				type="CONFIRMED"
				onActive={false}
			/>,
		);

		const button = container.querySelector("button");
		expect(button).toHaveClass("bg-green-500/10");
	});

	it("displays correct styling for PENDING status", () => {
		const { container } = render(
			<StatCard count={3} label="Pendentes" type="PENDING" onActive={false} />,
		);

		const button = container.querySelector("button");
		expect(button).toHaveClass("bg-yellow-500/10");
	});

	it("displays correct styling for CANCELED status", () => {
		const { container } = render(
			<StatCard
				count={2}
				label="Canceladas"
				type="CANCELED"
				onActive={false}
			/>,
		);

		const button = container.querySelector("button");
		expect(button).toHaveClass("bg-red-500/10");
	});

	it("displays correct styling for COMPLETED status", () => {
		const { container } = render(
			<StatCard
				count={20}
				label="Concluídas"
				type="COMPLETED"
				onActive={false}
			/>,
		);

		const button = container.querySelector("button");
		expect(button).toHaveClass("bg-blue-500/10");
	});

	it("applies active ring styling when onActive is true", () => {
		const { container } = render(
			<StatCard count={5} label="Active Card" type="ALL" onActive={true} />,
		);

		const button = container.querySelector("button");
		expect(button).toHaveClass("ring-2");
		expect(button).toHaveClass("ring-primary/50");
	});

	it("does not apply active ring styling when onActive is false", () => {
		const { container } = render(
			<StatCard count={5} label="Inactive Card" type="ALL" onActive={false} />,
		);

		const button = container.querySelector("button");
		expect(button).not.toHaveClass("ring-2");
	});

	it("displays zero count when count prop is 0", () => {
		render(<StatCard count={0} label="No items" type="ALL" onActive={false} />);

		expect(screen.getByText("0")).toBeInTheDocument();
	});

	it("displays large counts correctly", () => {
		render(
			<StatCard count={9999} label="Large count" type="ALL" onActive={false} />,
		);

		expect(screen.getByText("9999")).toBeInTheDocument();
	});

	it("uses ALL status as default for undefined type", () => {
		const { container } = render(
			<StatCard count={5} label="Default" onActive={false} />,
		);

		const button = container.querySelector("button");
		expect(button).toHaveClass("bg-primary/10");
	});

	it("renders with button type submit", () => {
		const { container } = render(
			<StatCard count={5} label="Test" type="ALL" onActive={false} />,
		);

		const button = container.querySelector('button[type="button"]');
		expect(button).toBeInTheDocument();
	});
});
