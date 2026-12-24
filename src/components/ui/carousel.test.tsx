import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@remixicon/react", () => ({
	RiArrowLeftSLine: () => <span data-testid="arrow-left">←</span>,
	RiArrowRightSLine: () => <span data-testid="arrow-right">→</span>,
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		onClick,
		...props
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		onClick?: () => void;
		[key: string]: unknown;
	}) => (
		<button
			type="button"
			disabled={disabled}
			onClick={onClick}
			data-testid="carousel-button"
			{...props}
		>
			{children}
		</button>
	),
}));

const mockApi = {
	canScrollPrev: vi.fn(() => true),
	canScrollNext: vi.fn(() => true),
	scrollPrev: vi.fn(),
	scrollNext: vi.fn(),
	on: vi.fn((event: string, handler: (api: unknown) => void) => {
		if (event === "select" || event === "reInit") {
			handler(mockApi);
		}
	}),
	off: vi.fn(),
};

vi.mock("embla-carousel-react", () => ({
	default: vi.fn(() => [{ current: null }, mockApi]),
}));

import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "./carousel";

describe("Carousel", () => {
	it("renders carousel with data-slot attribute", () => {
		const { container } = render(
			<Carousel>
				<div />
			</Carousel>,
		);
		expect(
			container.querySelector("[data-slot='carousel']"),
		).toBeInTheDocument();
	});

	it("renders carousel with region role", () => {
		const { container } = render(
			<Carousel>
				<div />
			</Carousel>,
		);
		expect(container.querySelector("[role='region']")).toBeInTheDocument();
	});

	it("renders carousel with carousel roledescription", () => {
		const { container } = render(
			<Carousel>
				<div />
			</Carousel>,
		);
		expect(
			container.querySelector("[aria-roledescription='carousel']"),
		).toBeInTheDocument();
	});

	it("renders CarouselContent", () => {
		render(
			<Carousel>
				<CarouselContent>
					<div>Content</div>
				</CarouselContent>
			</Carousel>,
		);
		expect(screen.getByText("Content")).toBeInTheDocument();
	});

	it("renders CarouselContent with data-slot", () => {
		const { container } = render(
			<Carousel>
				<CarouselContent>
					<div>Test</div>
				</CarouselContent>
			</Carousel>,
		);
		expect(
			container.querySelector("[data-slot='carousel-content']"),
		).toBeInTheDocument();
	});

	it("renders CarouselItem", () => {
		const { container } = render(
			<Carousel>
				<CarouselContent>
					<CarouselItem>
						<div>Slide 1</div>
					</CarouselItem>
				</CarouselContent>
			</Carousel>,
		);
		expect(screen.getByText("Slide 1")).toBeInTheDocument();
	});

	it("renders CarouselItem with data-slot", () => {
		const { container } = render(
			<Carousel>
				<CarouselContent>
					<CarouselItem>
						<div>Item</div>
					</CarouselItem>
				</CarouselContent>
			</Carousel>,
		);
		expect(
			container.querySelector("[data-slot='carousel-item']"),
		).toBeInTheDocument();
	});

	it("renders CarouselItem with group role", () => {
		const { container } = render(
			<Carousel>
				<CarouselContent>
					<CarouselItem>
						<div>Slide</div>
					</CarouselItem>
				</CarouselContent>
			</Carousel>,
		);
		expect(container.querySelector("[role='group']")).toBeInTheDocument();
	});

	it("renders CarouselItem with slide roledescription", () => {
		const { container } = render(
			<Carousel>
				<CarouselContent>
					<CarouselItem>
						<div>Slide</div>
					</CarouselItem>
				</CarouselContent>
			</Carousel>,
		);
		expect(
			container.querySelector("[aria-roledescription='slide']"),
		).toBeInTheDocument();
	});

	it("renders CarouselPrevious button", () => {
		render(
			<Carousel>
				<CarouselContent>
					<CarouselItem>Slide</CarouselItem>
				</CarouselContent>
				<CarouselPrevious />
			</Carousel>,
		);
		const buttons = screen.getAllByTestId("carousel-button");
		expect(buttons.length).toBeGreaterThan(0);
	});

	it("renders CarouselPrevious with data-slot", () => {
		const { container } = render(
			<Carousel>
				<CarouselContent>
					<CarouselItem>Slide</CarouselItem>
				</CarouselContent>
				<CarouselPrevious />
			</Carousel>,
		);
		expect(
			container.querySelector("[data-slot='carousel-previous']"),
		).toBeInTheDocument();
	});

	it("renders CarouselPrevious with left arrow icon", () => {
		render(
			<Carousel>
				<CarouselContent>
					<CarouselItem>Slide</CarouselItem>
				</CarouselContent>
				<CarouselPrevious />
			</Carousel>,
		);
		expect(screen.getByTestId("arrow-left")).toBeInTheDocument();
	});

	it("renders CarouselNext button", () => {
		render(
			<Carousel>
				<CarouselContent>
					<CarouselItem>Slide</CarouselItem>
				</CarouselContent>
				<CarouselNext />
			</Carousel>,
		);
		const buttons = screen.getAllByTestId("carousel-button");
		expect(buttons.length).toBeGreaterThan(0);
	});

	it("renders CarouselNext with data-slot", () => {
		const { container } = render(
			<Carousel>
				<CarouselContent>
					<CarouselItem>Slide</CarouselItem>
				</CarouselContent>
				<CarouselNext />
			</Carousel>,
		);
		expect(
			container.querySelector("[data-slot='carousel-next']"),
		).toBeInTheDocument();
	});

	it("renders CarouselNext with right arrow icon", () => {
		render(
			<Carousel>
				<CarouselContent>
					<CarouselItem>Slide</CarouselItem>
				</CarouselContent>
				<CarouselNext />
			</Carousel>,
		);
		expect(screen.getByTestId("arrow-right")).toBeInTheDocument();
	});

	it("renders multiple carousel items", () => {
		render(
			<Carousel>
				<CarouselContent>
					<CarouselItem>Slide 1</CarouselItem>
					<CarouselItem>Slide 2</CarouselItem>
					<CarouselItem>Slide 3</CarouselItem>
				</CarouselContent>
			</Carousel>,
		);
		expect(screen.getByText("Slide 1")).toBeInTheDocument();
		expect(screen.getByText("Slide 2")).toBeInTheDocument();
		expect(screen.getByText("Slide 3")).toBeInTheDocument();
	});

	it("renders both previous and next buttons", () => {
		const { container } = render(
			<Carousel>
				<CarouselContent>
					<CarouselItem>Slide</CarouselItem>
				</CarouselContent>
				<CarouselPrevious />
				<CarouselNext />
			</Carousel>,
		);
		expect(
			container.querySelector("[data-slot='carousel-previous']"),
		).toBeInTheDocument();
		expect(
			container.querySelector("[data-slot='carousel-next']"),
		).toBeInTheDocument();
	});

	it("accepts custom className on carousel", () => {
		const { container } = render(
			<Carousel className="custom-carousel">
				<div />
			</Carousel>,
		);
		expect(container.querySelector("[data-slot='carousel']")).toHaveClass(
			"custom-carousel",
		);
	});

	it("renders CarouselContent with overflow-hidden class", () => {
		const { container } = render(
			<Carousel>
				<CarouselContent>
					<div>Slide</div>
				</CarouselContent>
			</Carousel>,
		);
		expect(
			container.querySelector("[data-slot='carousel-content']"),
		).toHaveClass("overflow-hidden");
	});

	it("renders sr-only text on prev button", () => {
		render(
			<Carousel>
				<CarouselContent>
					<CarouselItem>Slide</CarouselItem>
				</CarouselContent>
				<CarouselPrevious />
			</Carousel>,
		);
		expect(screen.getByText("Previous slide")).toBeInTheDocument();
	});

	it("renders sr-only text on next button", () => {
		render(
			<Carousel>
				<CarouselContent>
					<CarouselItem>Slide</CarouselItem>
				</CarouselContent>
				<CarouselNext />
			</Carousel>,
		);
		expect(screen.getByText("Next slide")).toBeInTheDocument();
	});
});
