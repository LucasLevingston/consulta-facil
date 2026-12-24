import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({
	toast: {
		error: vi.fn(),
		success: vi.fn(),
	},
}));

vi.mock("./StarRating", () => ({
	StarRating: ({ onStarClick }: Record<string, unknown>) => (
		<button
			type="button"
			data-testid="star-rating"
			onClick={() => (onStarClick as (n: number) => void)(5)}
		>
			Star Rating
		</button>
	),
}));

vi.mock("./use-rate-appointment", () => ({
	useRateAppointment: vi.fn(),
}));

import { toast } from "sonner";
import { RateAppointmentForm } from "./RateAppointmentForm";
import { useRateAppointment } from "./use-rate-appointment";

const mockUseRateAppointment = vi.mocked(useRateAppointment);

describe("RateAppointmentForm", () => {
	const mockAppointment = {
		id: "apt-123",
		professionalName: "Dr. Silva",
	};

	beforeEach(() => {
		vi.clearAllMocks();
		mockUseRateAppointment.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue(undefined),
			isPending: false,
		} as never);
	});

	it("renders form with professional name", () => {
		render(
			<RateAppointmentForm appointment={mockAppointment} setOpen={vi.fn()} />,
		);
		expect(screen.getByText(/como foi sua consulta com/i)).toBeInTheDocument();
		expect(screen.getByText("Dr. Silva")).toBeInTheDocument();
	});

	it("renders star rating component", () => {
		render(
			<RateAppointmentForm appointment={mockAppointment} setOpen={vi.fn()} />,
		);
		expect(screen.getByTestId("star-rating")).toBeInTheDocument();
	});

	it("renders optional comment field", () => {
		render(
			<RateAppointmentForm appointment={mockAppointment} setOpen={vi.fn()} />,
		);
		expect(screen.getByLabelText(/comentário/i)).toBeInTheDocument();
		expect(screen.getByText(/opcional/i)).toBeInTheDocument();
	});

	it("renders submit button", () => {
		render(
			<RateAppointmentForm appointment={mockAppointment} setOpen={vi.fn()} />,
		);
		expect(
			screen.getByRole("button", { name: /enviar avaliação/i }),
		).toBeInTheDocument();
	});
	it.skip("shows error when no stars selected on submit", async () => {
		const user = userEvent.setup();
		render(
			<RateAppointmentForm appointment={mockAppointment} setOpen={vi.fn()} />,
		);
		const submitBtn = screen.getByRole("button", { name: /enviar avaliação/i });
		await user.click(submitBtn);
		expect(toast.error).toHaveBeenCalledWith(
			expect.stringContaining("Selecione uma avaliação"),
		);
	});

	it("calls mutateAsync with correct data on form submit", async () => {
		const user = userEvent.setup();
		const mockMutateAsync = vi.fn().mockResolvedValue(undefined);
		mockUseRateAppointment.mockReturnValue({
			mutateAsync: mockMutateAsync,
			isPending: false,
		} as never);

		render(
			<RateAppointmentForm appointment={mockAppointment} setOpen={vi.fn()} />,
		);

		await user.click(screen.getByTestId("star-rating"));
		const submitBtn = screen.getByRole("button", { name: /enviar avaliação/i });
		await user.click(submitBtn);

		expect(mockMutateAsync).toHaveBeenCalledWith(
			expect.objectContaining({
				id: "apt-123",
				data: expect.objectContaining({ stars: 5 }),
			}),
		);
	});

	it("shows success toast on successful submission", async () => {
		const user = userEvent.setup();
		mockUseRateAppointment.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue(undefined),
			isPending: false,
		} as never);

		render(
			<RateAppointmentForm appointment={mockAppointment} setOpen={vi.fn()} />,
		);

		await user.click(screen.getByTestId("star-rating"));
		await user.click(screen.getByRole("button", { name: /enviar avaliação/i }));

		expect(toast.success).toHaveBeenCalledWith(
			expect.stringContaining("Avaliação enviada"),
		);
	});

	it("closes dialog on successful submission", async () => {
		const user = userEvent.setup();
		const mockSetOpen = vi.fn();
		mockUseRateAppointment.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue(undefined),
			isPending: false,
		} as never);

		render(
			<RateAppointmentForm
				appointment={mockAppointment}
				setOpen={mockSetOpen}
			/>,
		);

		await user.click(screen.getByTestId("star-rating"));
		await user.click(screen.getByRole("button", { name: /enviar avaliação/i }));

		expect(mockSetOpen).toHaveBeenCalledWith(false);
	});

	it("shows loading state on submit button", () => {
		mockUseRateAppointment.mockReturnValue({
			mutateAsync: vi.fn(),
			isPending: true,
		} as never);

		render(
			<RateAppointmentForm appointment={mockAppointment} setOpen={vi.fn()} />,
		);

		const submitBtn = screen.getByRole("button", { name: /enviando/i });
		expect(submitBtn).toBeDisabled();
	});

	it("disables submit button when no stars selected", () => {
		render(
			<RateAppointmentForm appointment={mockAppointment} setOpen={vi.fn()} />,
		);

		const submitBtn = screen.getByRole("button", { name: /enviar avaliação/i });
		expect(submitBtn).toBeDisabled();
	});

	it("renders textarea with max length 500", () => {
		render(
			<RateAppointmentForm appointment={mockAppointment} setOpen={vi.fn()} />,
		);

		const textarea = screen.getByPlaceholderText(
			/conte como foi sua experiência/i,
		);
		expect(textarea).toHaveAttribute("maxlength", "500");
	});
});
